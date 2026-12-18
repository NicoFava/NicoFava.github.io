/* ===================================================================
   VIEWER.JS — Unified In-Site PDF Viewer & Scientific Figure Lightbox
   - Local PDFs: instant native iframe
   - NicoFava/Latex PDFs: tries same-origin GitHub Pages first, then
     streams via CORS fetch -> Blob URL (application/pdf) directly
     inside the site modal without duplicating 80+ MB of files!
   - Bilingual CV mode: inline [ IT | EN ] switcher inside modal header
   - Interactive Figure Lightbox: multi-plot gallery with keyboard nav
   =================================================================== */

(function () {
  'use strict';

  const LATEX_RAW_BASE = 'https://raw.githubusercontent.com/NicoFava/Latex/main/';
  const LATEX_BLOB_BASE = 'https://github.com/NicoFava/Latex/blob/main/';
  const LATEX_TREE_BASE = 'https://github.com/NicoFava/Latex/tree/main/';

  let activeBlobUrl = null;
  let activeAbortCtrl = null;
  let lastTriggerEl = null;
  let activeSourceType = 'tex';

  /* Lightbox state */
  let lbFigures = [];
  let lbIndex = 0;
  let lbTitle = '';
  let lbTriggerEl = null;

  /* Current CV base prefix ('' on Home, '../' on subpages, '/' on 404) */
  function getBasePath() {
    const page = document.body ? document.body.getAttribute('data-page') : 'home';
    if (page === 'home') return '';
    if (page === 'error404') return '/';
    return '../';
  }

  function t(key, fallback) {
    if (window.i18n && window.i18n.t) {
      const v = window.i18n.t(key);
      return v !== key ? v : (fallback || key);
    }
    return fallback || key;
  }

  function getLang() {
    return (window.i18n && window.i18n.getLang) ? window.i18n.getLang() : 'it';
  }

  function encodePathSegments(path) {
    return path.split('/').map(seg => encodeURIComponent(seg)).join('/');
  }

  function revokeBlob() {
    if (activeBlobUrl) {
      try { URL.revokeObjectURL(activeBlobUrl); } catch (_) {}
      activeBlobUrl = null;
    }
  }

  /* ==================== PDF MODAL ==================== */
  function ensurePdfModal() {
    let modal = document.getElementById('pdf-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'pdf-modal';
    modal.className = 'pdf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pdf-modal-title');
    modal.innerHTML = `
      <div class="pdf-modal-backdrop"></div>
      <div class="pdf-modal-container">
        <div class="pdf-modal-header">
          <div class="pdf-modal-title-wrap">
            <h3 class="pdf-modal-title" id="pdf-modal-title"></h3>
            <div class="pdf-cv-switch" id="pdf-cv-switch" hidden>
              <button type="button" data-cv-lang="it">IT</button>
              <button type="button" data-cv-lang="en">EN</button>
            </div>
          </div>
          <div class="pdf-modal-controls">
            <a class="pdf-modal-action pdf-source-link" href="#" target="_blank" rel="noopener noreferrer" hidden></a>
            <a class="pdf-modal-action pdf-open-tab" href="#" target="_blank" rel="noopener noreferrer"></a>
            <a class="pdf-modal-action pdf-download" href="#" download></a>
            <button type="button" class="pdf-modal-close" aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div class="pdf-modal-body">
          <div class="pdf-loading-state" id="pdf-loading-state" hidden>
            <div class="pdf-spinner" aria-hidden="true"></div>
            <div id="pdf-loading-msg"></div>
            <div class="pdf-progress-wrap" id="pdf-progress-wrap" hidden>
              <div class="pdf-progress-track">
                <div class="pdf-progress-fill" id="pdf-progress-fill"></div>
              </div>
              <div class="pdf-progress-meta" id="pdf-progress-meta"></div>
            </div>
            <a class="btn btn-outline" id="pdf-fallback-btn" href="#" target="_blank" rel="noopener noreferrer" hidden></a>
          </div>
          <iframe class="pdf-modal-iframe" id="pdf-modal-iframe" title="PDF Document Viewer"></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.pdf-modal-backdrop').addEventListener('click', closePdfModal);
    modal.querySelector('.pdf-modal-close').addEventListener('click', closePdfModal);
    modal.querySelector('#pdf-cv-switch').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-cv-lang]');
      if (!btn) return;
      openCvModal(btn.getAttribute('data-cv-lang'), lastTriggerEl);
    });

    updatePdfLabels();
    return modal;
  }

  function updatePdfLabels() {
    const modal = document.getElementById('pdf-modal');
    if (!modal) return;
    const srcBtn = modal.querySelector('.pdf-source-link');
    const tabBtn = modal.querySelector('.pdf-open-tab');
    const dlBtn = modal.querySelector('.pdf-download');
    const closeBtn = modal.querySelector('.pdf-modal-close');
    if (srcBtn) {
      srcBtn.textContent = activeSourceType === 'folder'
        ? t('pdf.folder', 'Cartella GitHub ↗')
        : t('pdf.source', 'Sorgente .tex ↗');
    }
    if (tabBtn) tabBtn.textContent = t('pdf.openTab', 'Nuova scheda ↗');
    if (dlBtn) dlBtn.textContent = t('pdf.download', 'Scarica PDF');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('pdf.close', 'Chiudi'));
  }

  function formatMb(bytes) {
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function closePdfModal() {
    const modal = document.getElementById('pdf-modal');
    if (!modal || !modal.classList.contains('active')) return;
    if (activeAbortCtrl) {
      activeAbortCtrl.abort();
      activeAbortCtrl = null;
    }
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      const iframe = modal.querySelector('#pdf-modal-iframe');
      if (iframe) iframe.src = 'about:blank';
      revokeBlob();
    }, 260);
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  async function openPdf(opts) {
    const modal = ensurePdfModal();
    updatePdfLabels();

    if (activeAbortCtrl) {
      activeAbortCtrl.abort();
      activeAbortCtrl = null;
    }
    revokeBlob();

    lastTriggerEl = opts.triggerEl || lastTriggerEl || null;

    const titleEl = modal.querySelector('#pdf-modal-title');
    const cvSwitch = modal.querySelector('#pdf-cv-switch');
    const srcBtn = modal.querySelector('.pdf-source-link');
    const tabBtn = modal.querySelector('.pdf-open-tab');
    const dlBtn = modal.querySelector('.pdf-download');
    const iframe = modal.querySelector('#pdf-modal-iframe');
    const loadingBox = modal.querySelector('#pdf-loading-state');
    const loadingMsg = modal.querySelector('#pdf-loading-msg');
    const progressWrap = modal.querySelector('#pdf-progress-wrap');
    const progressFill = modal.querySelector('#pdf-progress-fill');
    const progressMeta = modal.querySelector('#pdf-progress-meta');
    const fallbackBtn = modal.querySelector('#pdf-fallback-btn');
    const spinner = modal.querySelector('.pdf-spinner');

    titleEl.textContent = opts.title || 'PDF';

    // Determine source link label ('tex' vs 'folder' vs 'none')
    if (opts.sourceType) {
      activeSourceType = opts.sourceType;
    } else if (opts.latexPath && opts.latexPath.indexOf('appunti_vari/') === 0) {
      activeSourceType = 'folder';
    } else {
      activeSourceType = 'tex';
    }
    updatePdfLabels();

    // Bilingual CV switcher visibility
    if (opts.cvMode) {
      cvSwitch.hidden = false;
      cvSwitch.querySelectorAll('button').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-cv-lang') === opts.cvLang);
      });
    } else {
      cvSwitch.hidden = true;
    }

    // Source link (.tex directory or GitHub folder)
    if (activeSourceType === 'none') {
      srcBtn.hidden = true;
    } else if (opts.sourceUrl) {
      srcBtn.hidden = false;
      srcBtn.href = opts.sourceUrl;
    } else if (opts.latexPath) {
      const folder = opts.latexPath.split('/').slice(0, -1).join('/');
      srcBtn.hidden = false;
      srcBtn.href = LATEX_TREE_BASE + encodePathSegments(folder);
    } else {
      srcBtn.hidden = true;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.pdf-modal-close').focus();

    // Local PDF path (instant)
    if (opts.url && !opts.latexPath) {
      const safeUrl = encodeURI(opts.url);
      loadingBox.hidden = true;
      if (progressWrap) progressWrap.hidden = true;
      iframe.src = safeUrl;
      tabBtn.href = safeUrl;
      dlBtn.href = safeUrl;
      dlBtn.setAttribute('download', opts.filename || '');
      return;
    }

    // Remote NicoFava/Latex PDF path (zero-duplication in-site rendering with live progress!)
    if (opts.latexPath) {
      const encoded = encodePathSegments(opts.latexPath);
      const rawUrl = LATEX_RAW_BASE + encoded;
      const ghViewerUrl = LATEX_BLOB_BASE + encoded;

      tabBtn.href = ghViewerUrl;
      dlBtn.href = rawUrl;
      dlBtn.removeAttribute('download');

      loadingBox.hidden = false;
      spinner.hidden = false;
      fallbackBtn.hidden = true;
      if (progressWrap) {
        progressWrap.hidden = true;
        progressFill.style.width = '0%';
        progressMeta.textContent = '';
      }
      loadingMsg.textContent = t('pdf.loading', 'Caricamento PDF dal repository NicoFava/Latex...');
      iframe.src = 'about:blank';

      // Stream PDF directly via CORS-enabled raw.githubusercontent.com -> Blob URL (application/pdf)
      const ctrl = new AbortController();
      activeAbortCtrl = ctrl;
      try {
        const res = await fetch(rawUrl, { signal: ctrl.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const totalBytes = parseInt(res.headers.get('content-length') || '0', 10);
        let blob;

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const chunks = [];
          let received = 0;
          let lastUiUpdate = 0;

          if (progressWrap && totalBytes > 0) {
            progressWrap.hidden = false;
            progressMeta.textContent = '0% · 0.0 / ' + formatMb(totalBytes);
          }

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (ctrl.signal.aborted) return;
            chunks.push(value);
            received += value.byteLength;

            const now = performance.now();
            if (progressWrap && (now - lastUiUpdate > 65 || (totalBytes > 0 && received >= totalBytes))) {
              lastUiUpdate = now;
              progressWrap.hidden = false;
              if (totalBytes > 0) {
                const pct = Math.min(100, Math.round((received / totalBytes) * 100));
                progressFill.style.width = pct + '%';
                progressMeta.textContent = pct + '% · ' + formatMb(received) + ' / ' + formatMb(totalBytes);
              } else {
                progressFill.style.width = '100%';
                progressMeta.textContent = formatMb(received);
              }
            }
          }

          if (ctrl.signal.aborted) return;
          blob = new Blob(chunks, { type: 'application/pdf' });
        } else {
          const buf = await res.arrayBuffer();
          if (ctrl.signal.aborted) return;
          blob = new Blob([buf], { type: 'application/pdf' });
        }

        activeBlobUrl = URL.createObjectURL(blob);
        iframe.src = activeBlobUrl;
        tabBtn.href = activeBlobUrl;
        dlBtn.href = activeBlobUrl;
        dlBtn.setAttribute('download', opts.filename || opts.latexPath.split('/').pop() || 'document.pdf');
        loadingBox.hidden = true;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        // Seamless fallback to local PDF copy if provided (e.g. bilingual CVs)
        if (opts.url) {
          const safeUrl = encodeURI(opts.url);
          iframe.src = safeUrl;
          tabBtn.href = safeUrl;
          dlBtn.href = safeUrl;
          dlBtn.setAttribute('download', opts.filename || '');
          loadingBox.hidden = true;
          return;
        }
        spinner.hidden = true;
        if (progressWrap) progressWrap.hidden = true;
        loadingMsg.textContent = t('pdf.error', 'Impossibile caricare l\'anteprima inline. Puoi aprire il PDF direttamente su GitHub.');
        fallbackBtn.textContent = t('pdf.openGithub', 'Apri su GitHub ↗');
        fallbackBtn.href = ghViewerUrl;
        fallbackBtn.hidden = false;
      } finally {
        if (activeAbortCtrl === ctrl) activeAbortCtrl = null;
      }
    }
  }

  function openCvModal(cvLang, triggerEl) {
    const lang = (cvLang === 'en' || cvLang === 'it') ? cvLang : getLang();
    const base = getBasePath();
    const filename = lang === 'en' ? 'cv-favagrossa-en.pdf' : 'cv-favagrossa-it.pdf';
    const latexPath = lang === 'en'
      ? 'Nicolò_Favagrossa_CV_ENG/main.pdf'
      : 'Nicolò_Favagrossa_CV_IT/main.pdf';
    const title = lang === 'en'
      ? 'Curriculum Vitae — Nicolò Favagrossa (EN)'
      : 'Curriculum Vitae — Nicolò Favagrossa (IT)';

    openPdf({
      latexPath: latexPath,
      url: base + 'assets/docs/' + filename,
      filename: filename,
      title: title,
      sourceUrl: lang === 'en'
        ? LATEX_TREE_BASE + encodePathSegments('Nicolò_Favagrossa_CV_ENG')
        : LATEX_TREE_BASE + encodePathSegments('Nicolò_Favagrossa_CV_IT'),
      cvMode: true,
      cvLang: lang,
      triggerEl: triggerEl
    });
  }

  /* ==================== FIGURE LIGHTBOX ==================== */
  function ensureLightbox() {
    let lb = document.getElementById('figure-lightbox');
    if (lb) return lb;

    lb = document.createElement('div');
    lb.id = 'figure-lightbox';
    lb.className = 'figure-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-labelledby', 'lightbox-title');
    lb.innerHTML = `
      <div class="lightbox-backdrop"></div>
      <div class="lightbox-container">
        <div class="lightbox-header">
          <div>
            <span class="lightbox-title" id="lightbox-title"></span>
            <span class="lightbox-counter" id="lightbox-counter"></span>
          </div>
          <button type="button" class="lightbox-close" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="lightbox-stage">
          <button type="button" class="lightbox-nav lightbox-prev" id="lightbox-prev" aria-label="Previous figure">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <img class="lightbox-img" id="lightbox-img" src="" alt="">
          <button type="button" class="lightbox-nav lightbox-next" id="lightbox-next" aria-label="Next figure">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <div class="lightbox-footer">
          <p class="lightbox-caption" id="lightbox-caption"></p>
          <div class="lightbox-thumbs" id="lightbox-thumbs"></div>
        </div>
      </div>
    `;
    document.body.appendChild(lb);

    lb.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);
    lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lb.querySelector('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    lb.querySelector('#lightbox-next').addEventListener('click', () => stepLightbox(1));

    return lb;
  }

  function renderLightboxSlide() {
    const lb = document.getElementById('figure-lightbox');
    if (!lb || !lbFigures.length) return;

    const fig = lbFigures[lbIndex];
    const lang = getLang();
    const caption = (lang === 'en' ? fig.captionEn : fig.captionIt) || fig.captionIt || fig.captionEn || '';

    lb.querySelector('#lightbox-title').textContent = lbTitle;
    lb.querySelector('#lightbox-counter').textContent = lbFigures.length > 1
      ? `FIG. ${lbIndex + 1} / ${lbFigures.length}`
      : 'FIG. 1 / 1';

    const img = lb.querySelector('#lightbox-img');
    img.src = fig.src;
    img.alt = caption || lbTitle;

    lb.querySelector('#lightbox-caption').textContent = caption;

    const prevBtn = lb.querySelector('#lightbox-prev');
    const nextBtn = lb.querySelector('#lightbox-next');
    const multi = lbFigures.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;

    const thumbs = lb.querySelector('#lightbox-thumbs');
    if (multi) {
      thumbs.innerHTML = lbFigures.map((f, i) => `
        <button type="button" class="lightbox-thumb${i === lbIndex ? ' active' : ''}" data-idx="${i}" aria-label="Figure ${i + 1}">
          <img src="${f.src}" alt="">
        </button>
      `).join('');
      thumbs.querySelectorAll('.lightbox-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
          lbIndex = parseInt(btn.getAttribute('data-idx'), 10);
          renderLightboxSlide();
        });
      });
    } else {
      thumbs.innerHTML = '';
    }
  }

  function stepLightbox(delta) {
    if (lbFigures.length < 2) return;
    lbIndex = (lbIndex + delta + lbFigures.length) % lbFigures.length;
    renderLightboxSlide();
  }

  function openFigures(opts) {
    const lb = ensureLightbox();
    lbFigures = opts.figures || [];
    if (!lbFigures.length) return;
    lbIndex = Math.max(0, Math.min(opts.index || 0, lbFigures.length - 1));
    lbTitle = opts.title || '';
    lbTriggerEl = opts.triggerEl || null;

    renderLightboxSlide();
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lightbox-close').focus();
  }

  function closeLightbox() {
    const lb = document.getElementById('figure-lightbox');
    if (!lb || !lb.classList.contains('active')) return;
    lb.classList.remove('active');
    document.body.style.overflow = '';
    if (lbTriggerEl && typeof lbTriggerEl.focus === 'function') {
      lbTriggerEl.focus();
    }
  }

  /* ==================== GLOBAL KEYBOARD & DELEGATED CLICKS ==================== */
  window.addEventListener('keydown', function (e) {
    const pdfModal = document.getElementById('pdf-modal');
    const lb = document.getElementById('figure-lightbox');

    if (e.key === 'Escape') {
      if (lb && lb.classList.contains('active')) {
        e.preventDefault();
        closeLightbox();
      } else if (pdfModal && pdfModal.classList.contains('active')) {
        e.preventDefault();
        closePdfModal();
      }
    } else if (lb && lb.classList.contains('active')) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    }
  }, true);

  document.addEventListener('click', function (e) {
    const cvBtn = e.target.closest('[data-open-cv]');
    if (cvBtn) {
      e.preventDefault();
      const forcedLang = cvBtn.getAttribute('data-open-cv');
      openCvModal(forcedLang === 'auto' ? getLang() : forcedLang, cvBtn);
      return;
    }

    const pdfBtn = e.target.closest('[data-pdf-url], [data-latex-pdf]');
    if (pdfBtn) {
      e.preventDefault();
      openPdf({
        url: pdfBtn.getAttribute('data-pdf-url') || null,
        latexPath: pdfBtn.getAttribute('data-latex-pdf') || null,
        title: pdfBtn.getAttribute('data-pdf-title') || 'Document',
        sourceUrl: pdfBtn.getAttribute('data-pdf-source') || null,
        sourceType: pdfBtn.getAttribute('data-source-type') || null,
        filename: pdfBtn.getAttribute('data-pdf-filename') || null,
        triggerEl: pdfBtn
      });
    }
  });

  window.addEventListener('langchange', function () {
    updatePdfLabels();
    const lb = document.getElementById('figure-lightbox');
    if (lb && lb.classList.contains('active')) renderLightboxSlide();
  });

  window.SiteViewer = {
    openPdf: openPdf,
    openCv: openCvModal,
    openFigures: openFigures,
    closePdf: closePdfModal,
    closeFigures: closeLightbox,
    latexTreeUrl: function (subPath) {
      return LATEX_TREE_BASE + encodePathSegments(subPath);
    }
  };
})();
