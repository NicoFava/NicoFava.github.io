/* ===================================================================
   MAIN.JS — Navigation, scroll effects, accessibility & UI interactions
   =================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* === Navbar scroll, progress bar & Back-to-top === */
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    function highlightActiveSection() {
      if (navAnchors.length === 0) return;

      const currentScroll = window.scrollY;

      /* Clear highlight when user is in the top Hero section */
      if (currentScroll < 200) {
        navAnchors.forEach(item => item.classList.remove('active'));
        return;
      }

      /* Highlight last anchor (#contact) when scrolled to bottom of page */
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

      if (navbar) {
        navbar.classList.toggle('scrolled', currentScroll > 50);
      }

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (currentScroll / docHeight) * 100)) : 0;
        progressBar.style.width = pct + '%';
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', currentScroll > 420);
      }

      highlightActiveSection();
      scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    }, { passive: true });

    /* Run once immediately on initial page load */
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

    function toggleMenu() {
      const isOpen = navLinks && !navLinks.classList.contains('open');
      setMenuOpen(Boolean(isOpen));
    }

    function closeMenu() {
      setMenuOpen(false);
    }

    if (hamburger) {
      hamburger.addEventListener('click', toggleMenu);
    }

    if (navOverlay) {
      navOverlay.addEventListener('click', closeMenu);
    }

    if (navLinks) {
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
      });
    }

    /* Close mobile menu on Escape or desktop resize */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks && navLinks.classList.contains('open')) {
        closeMenu();
        if (hamburger) hamburger.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('open')) {
        closeMenu();
      }
    }, { passive: true });

    /* === Scroll reveal (Intersection Observer) === */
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
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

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
              if (revealObserver) {
                revealObserver.observe(el);
              } else {
                el.classList.add('visible');
              }
            });
          }
        });
      }

      tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', function () {
          activateTab(this, false);
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const dir = e.key === 'ArrowRight' ? 1 : -1;
            const nextIdx = (idx + dir + tabButtons.length) % tabButtons.length;
            activateTab(tabButtons[nextIdx], true);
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
          const copiedLabel = window.i18n ? window.i18n.t('contact.copied') : '✓ Copied!';
          this.textContent = copiedLabel;
          this.classList.add('copied');
          clearTimeout(this._copyTimer);
          this._copyTimer = setTimeout(() => {
            this.classList.remove('copied');
            this.textContent = window.i18n ? window.i18n.t('contact.copy') : 'Copy';
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(showCopied).catch(() => {
            fallbackCopy(email, showCopied);
          });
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
      } catch (_) {
        /* Ignore */
      }
      document.body.removeChild(ta);
    }

    /* === Dynamic footer year === */
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    /* === Smooth scroll for anchor links === */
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
