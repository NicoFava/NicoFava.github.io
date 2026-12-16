/* ===================================================================
   MAIN.JS — Theme switcher, navigation, scroll UI, ARIA tabs & copy
   =================================================================== */

(function () {
  'use strict';

  /* --- Apply saved theme immediately to avoid flash --- */
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  function updateThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f7f5f0' : '#0b0c0e');
    }
  }
  updateThemeMeta(savedTheme);

  document.addEventListener('DOMContentLoaded', function () {

    /* === Theme Toggle (Lab Dark <-> Editorial Paper Light) === */
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateThemeMeta(next);
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
      });
    }

    /* === Navbar scroll, progress bar & Back-to-top === */
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    function highlightActiveSection() {
      if (navAnchors.length === 0) return;
      const currentScroll = window.scrollY;

      if (currentScroll < 200) {
        navAnchors.forEach(item => item.classList.remove('active'));
        return;
      }

      const atBottom = (window.innerHeight + currentScroll) >= (document.documentElement.scrollHeight - 50);
      if (atBottom) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          const lastId = '#' + lastSection.getAttribute('id');
          navAnchors.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === lastId);
          });
          return;
        }
      }

      const probeY = currentScroll + 220;
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        if (probeY >= sectionTop && probeY < sectionTop + sectionHeight) {
          navAnchors.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === '#' + sectionId);
          });
        }
      });
    }

    let scrollTicking = false;
    function updateScrollUI() {
      const currentScroll = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', currentScroll > 40);

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (currentScroll / docHeight) * 100)) : 0;
        progressBar.style.width = pct + '%';
      }

      if (backToTopBtn) backToTopBtn.classList.toggle('visible', currentScroll > 420);

      highlightActiveSection();
      scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    }, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* === Mobile menu === */
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navOverlay = document.querySelector('.nav-overlay');

    function setMenuOpen(isOpen) {
      if (!hamburger || !navLinks) return;
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navLinks.classList.toggle('open', isOpen);
      if (navOverlay) navOverlay.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (hamburger) hamburger.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('open')));
    if (navOverlay) navOverlay.addEventListener('click', () => setMenuOpen(false));
    if (navLinks) {
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        if (hamburger) hamburger.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('open')) {
        setMenuOpen(false);
      }
    }, { passive: true });

    /* === Scroll reveal === */
    const revealElements = document.querySelectorAll('.reveal');
    let revealObserver;

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      revealElements.forEach(el => revealObserver.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add('visible'));
    }
    window._revealObserver = revealObserver;

    /* === Tab Toggle (Experience / Education) with ARIA & Keyboard === */
    const tabContainer = document.getElementById('exp-tabs');
    if (tabContainer) {
      const tabButtons = Array.from(tabContainer.querySelectorAll('button[data-tab]'));

      function activateTab(btn, moveFocus) {
        const targetTab = btn.dataset.tab;
        tabButtons.forEach(b => {
          const isSelected = b === btn;
          b.classList.toggle('active', isSelected);
          b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
          b.setAttribute('tabindex', isSelected ? '0' : '-1');
        });
        if (moveFocus) btn.focus();

        document.querySelectorAll('.timeline-panel').forEach(panel => {
          const isTarget = panel.id === 'panel-' + targetTab;
          panel.classList.toggle('active', isTarget);
          panel.hidden = !isTarget;
          if (isTarget) {
            panel.querySelectorAll('.reveal:not(.visible)').forEach(el => {
              el.classList.add('visible');
            });
          }
        });
      }

      tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => activateTab(btn, false));
        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const dir = e.key === 'ArrowRight' ? 1 : -1;
            activateTab(tabButtons[(idx + dir + tabButtons.length) % tabButtons.length], true);
          }
        });
      });
    }

    /* === Quick Copy Email Buttons === */
    document.querySelectorAll('.copy-email-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const email = this.getAttribute('data-email');
        if (!email) return;

        const showCopied = () => {
          this.textContent = window.i18n ? window.i18n.t('contact.copied') : 'Copied';
          this.classList.add('copied');
          clearTimeout(this._copyTimer);
          this._copyTimer = setTimeout(() => {
            this.classList.remove('copied');
            this.textContent = window.i18n ? window.i18n.t('contact.copy') : 'Copy';
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(showCopied).catch(() => fallbackCopy(email, showCopied));
        } else {
          fallbackCopy(email, showCopied);
        }
      });
    });

    function fallbackCopy(text, callback) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        callback();
      } catch (_) {}
      document.body.removeChild(ta);
    }

    /* === Dynamic footer year === */
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* === Smooth scroll === */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });
})();
