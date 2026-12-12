/* ===================================================================
   PROJECTS.JS — Fetch GitHub repos, filter & render project cards
   Supports two modes:
   - Home page (preview): shows first 3 pinned repos in a 3-column grid
   - Projects page (full): shows all pinned repos with filters & PDF modal
   =================================================================== */

(function () {
  'use strict';

  const CACHE_KEY = 'nf_github_repos_v1';
  const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

  /* --- Pinned repos configuration --- */
  const PINNED_REPOS = [
    'higgs-production-analysis',
    'icecube-neutrino-analysis',
    'auger-anisotropy-scan',
    'juno-cosmic-muons-analysis',
    'atlas-hzz4l-analysis',
    'MC-Nuclear-Scattering',
    'Latex'
  ];

  /* --- Project icons mapping --- */
  const PROJECT_ICONS = {
    'higgs-production-analysis': '🔬',
    'icecube-neutrino-analysis': '🧊',
    'auger-anisotropy-scan': '🔭',
    'juno-cosmic-muons-analysis': '🌌',
    'atlas-hzz4l-analysis': '💥',
    'MC-Nuclear-Scattering': '⚛️',
    'Latex': '📝'
  };

  /* --- Language color mapping --- */
  const LANG_COLORS = {
    'Python': '#3572A5',
    'C++': '#f34b7d',
    'TeX': '#3D6117',
    'Jupyter Notebook': '#F37626',
    'Shell': '#89e051',
    'C': '#555555'
  };

  /* --- Extended project data --- */
  const PROJECT_DETAILS = {
    'higgs-production-analysis': {
      techStack: ['Python', 'MadGraph5', 'Pythia8', 'Delphes', 'PyROOT', 'ROOT'],
      presentation: 'assets/docs/HIGGS.pdf',
      highlights: {
        it: [
          'Simulazione Monte Carlo dei meccanismi di produzione del Bosone di Higgs (ggF, VBF, WH, ZH)',
          'Analisi delle firme cinematiche con MadGraph5_aMC@NLO, Pythia8 e Delphes',
          'Identificazione "blind" del meccanismo di produzione su campioni ATLAS Open Data',
          'Ricostruzione della massa invariante a 4 leptoni e confronto con simulazioni teoriche'
        ],
        en: [
          'Monte Carlo simulation of Higgs boson production mechanisms (ggF, VBF, WH, ZH)',
          'Kinematic signature analysis with MadGraph5_aMC@NLO, Pythia8, and Delphes',
          'Blind identification of the production mechanism on ATLAS Open Data samples',
          'Four-lepton invariant mass reconstruction and comparison with theoretical simulations'
        ]
      }
    },
    'icecube-neutrino-analysis': {
      techStack: ['Python', 'SkyLLH', 'HEALPix', 'NumPy', 'Matplotlib', 'Astropy'],
      presentation: 'assets/docs/ICECUBE.pdf',
      highlights: {
        it: [
          'Ricerca di sorgenti puntiformi di neutrini astrofisici con 14 anni di dati IceCube',
          'Analisi di likelihood non-binnata per identificare clustering spaziale',
          'Mappe del cielo HEALPix per distribuzione eventi e dipendenza energia-declinazione',
          'Stima del fondo tramite scrambling Monte Carlo e calcolo p-value con look-elsewhere effect'
        ],
        en: [
          'Astrophysical neutrino point-source search with 14 years of IceCube data',
          'Unbinned maximum likelihood analysis to identify spatial clustering',
          'HEALPix skymaps for event distributions and energy-declination dependencies',
          'Background estimation via Monte Carlo scrambling and p-value calculation with look-elsewhere effect'
        ]
      }
    },
    'auger-anisotropy-scan': {
      techStack: ['Python', 'NumPy', 'Matplotlib', 'Monte Carlo', 'HEALPix'],
      highlights: {
        it: [
          'Scansione angolare automatizzata per la ricerca di eccessi di raggi cosmici',
          'Generazione di mappe di cielo isotrope tramite simulazione Monte Carlo',
          'Analisi statistica di clustering attorno a sorgenti candidate (NGC 5128)',
          'Ottimizzazione delle prestazioni per grandi dataset di eventi UHECR'
        ],
        en: [
          'Automated angular scanning for cosmic ray excess detection',
          'Generation of isotropic sky maps via Monte Carlo simulation',
          'Statistical clustering analysis around candidate sources (NGC 5128)',
          'Performance optimization for large UHECR event datasets'
        ]
      }
    },
    'juno-cosmic-muons-analysis': {
      techStack: ['C++', 'CERN ROOT', 'Bash', 'Linux'],
      presentation: 'assets/docs/Presentazione._Nicolò_Favagrossa.pdf',
      highlights: {
        it: [
          'Pipeline completa di analisi dati: dal formato grezzo alle distribuzioni fisiche',
          'Metodo di selezione muoni indipendente confrontato con gli algoritmi ufficiali JUNO',
          'Analisi del tasso di muoni e confronto con simulazioni Monte Carlo',
          'Contributo alla strategia di veto del fondo cosmogenico del rivelatore'
        ],
        en: [
          'Complete data analysis pipeline: from raw format to physical distributions',
          'Independent muon selection method benchmarked against official JUNO algorithms',
          'Muon rate analysis and comparison with Monte Carlo simulations',
          'Contribution to the detector\'s cosmogenic background veto strategy'
        ]
      }
    },
    'atlas-hzz4l-analysis': {
      techStack: ['Python', 'PyROOT', 'ROOT', 'Jupyter'],
      highlights: {
        it: [
          'Ricostruzione del canale di scoperta del Bosone di Higgs (H → ZZ* → 4ℓ)',
          'Pipeline batch automatizzata su 10 fb⁻¹ di ATLAS Open Data a 13 TeV',
          'Cutflow cinematici ottimizzati e stima del fondo',
          '"Money Plots" con ratio pad, incertezze statistiche e stile pubblicazione'
        ],
        en: [
          'Reconstruction of the Higgs boson discovery channel (H → ZZ* → 4ℓ)',
          'Automated batch pipeline on 10 fb⁻¹ of ATLAS Open Data at 13 TeV',
          'Optimized kinematic cutflows and background estimation',
          'Publication-style "Money Plots" with ratio pads and statistical uncertainties'
        ]
      }
    },
    'MC-Nuclear-Scattering': {
      techStack: ['C++', 'CERN ROOT', 'Monte Carlo'],
      highlights: {
        it: [
          'Simulazione dell\'esperimento di scattering Compton nucleare',
          'Propagazione degli errori sulla sezione d\'urto differenziale tramite metodo Monte Carlo',
          'Generazione di pseudo-dati e analisi di sensibilità',
          'Validazione dei risultati analitici con approcci numerici'
        ],
        en: [
          'Simulation of the nuclear Compton scattering experiment',
          'Error propagation on the differential cross-section via Monte Carlo method',
          'Pseudo-data generation and sensitivity analysis',
          'Validation of analytical results with numerical approaches'
        ]
      }
    },
    'Latex': {
      techStack: ['LaTeX', 'TikZ', 'Beamer'],
      highlights: {
        it: [
          'Archivio organizzato di materiale accademico e professionale',
          'Template personalizzati per tesi, relazioni e presentazioni',
          'Appunti di corsi universitari formattati professionalmente',
          'In continuo aggiornamento con nuovo materiale'
        ],
        en: [
          'Organized archive of academic and professional material',
          'Custom templates for theses, reports, and presentations',
          'Professionally formatted university course notes',
          'Continuously updated with new material'
        ]
      }
    }
  };

  /* --- Fallback data (in case GitHub API rate-limits or offline) --- */
  const FALLBACK_DATA = [
    {
      name: 'higgs-production-analysis',
      html_url: 'https://github.com/NicoFava/higgs-production-analysis',
      language: 'Python',
      stargazers_count: 0,
      description: 'Analysis of Higgs boson production mechanisms (ggF, VBF, WH, ZH) using MadGraph simulations and ATLAS Open Data.'
    },
    {
      name: 'icecube-neutrino-analysis',
      html_url: 'https://github.com/NicoFava/icecube-neutrino-analysis',
      language: 'Python',
      stargazers_count: 1,
      description: 'Astrophysical neutrino point-source search using IceCube Tracks data (2008-2022), featuring SkyLLH likelihood analysis and HEALPix skymaps.'
    },
    {
      name: 'auger-anisotropy-scan',
      html_url: 'https://github.com/NicoFava/auger-anisotropy-scan',
      language: 'Python',
      stargazers_count: 1,
      description: 'Advanced statistical analysis suite for ultra-high-energy cosmic rays.'
    },
    {
      name: 'juno-cosmic-muons-analysis',
      html_url: 'https://github.com/NicoFava/juno-cosmic-muons-analysis',
      language: 'C++',
      stargazers_count: 1,
      description: 'C++/ROOT data analysis pipeline for characterizing the cosmic muon flux during the filling phase of the JUNO Central Detector.'
    },
    {
      name: 'atlas-hzz4l-analysis',
      html_url: 'https://github.com/NicoFava/atlas-hzz4l-analysis',
      language: 'Python',
      stargazers_count: 1,
      description: 'A PyROOT-based analysis of the Higgs boson discovery channel (H -> ZZ* -> 4l) using ATLAS 13 TeV Open Data.'
    },
    {
      name: 'MC-Nuclear-Scattering',
      html_url: 'https://github.com/NicoFava/MC-Nuclear-Scattering',
      language: 'C++',
      stargazers_count: 1,
      description: 'Monte Carlo simulation in C++/ROOT for error propagation on the nuclear Compton scattering cross-section.'
    },
    {
      name: 'Latex',
      html_url: 'https://github.com/NicoFava/Latex',
      language: 'TeX',
      stargazers_count: 1,
      description: 'Continuously updated archive of academic, professional, and personal LaTeX material.'
    }
  ];

  /* --- Detect page mode & state --- */
  const isProjectsPage = document.getElementById('projects-page-container') !== null;
  const container = document.getElementById(isProjectsPage ? 'projects-page-container' : 'projects-container');
  const filterContainer = document.getElementById('projects-filters');

  if (!container) return;

  let cachedRepos = null;
  let currentFilter = 'all';
  let lastTriggerBtn = null;

  function t(key, fallback) {
    if (window.i18n && window.i18n.t) {
      const val = window.i18n.t(key);
      return val !== key ? val : (fallback || key);
    }
    return fallback || key;
  }

  function matchesFilter(repo, filter) {
    if (filter === 'all') return true;
    const details = PROJECT_DETAILS[repo.name] || {};
    const stack = details.techStack || [];

    if (filter === 'python') {
      return repo.language === 'Python' || stack.includes('Python');
    }
    if (filter === 'cpp') {
      return repo.language === 'C++' || stack.some(s => s.includes('C++') || s.includes('ROOT'));
    }
    if (filter === 'slides') {
      return Boolean(details.presentation);
    }
    return true;
  }

  function getPinnedRepos(repos) {
    return PINNED_REPOS
      .map(name => repos.find(r => r.name === name))
      .filter(Boolean);
  }

  /* --- Render filter pills on Projects page --- */
  function renderFilters(repos) {
    if (!filterContainer || !isProjectsPage) return;

    const pinned = getPinnedRepos(repos);
    const filters = [
      { id: 'all', label: t('projects.filter.all', 'Tutti'), count: pinned.length },
      { id: 'python', label: t('projects.filter.python', 'Python'), count: pinned.filter(r => matchesFilter(r, 'python')).length },
      { id: 'cpp', label: t('projects.filter.cpp', 'C++ / ROOT'), count: pinned.filter(r => matchesFilter(r, 'cpp')).length },
      { id: 'slides', label: t('projects.filter.slides', '📊 Con Presentazione'), count: pinned.filter(r => matchesFilter(r, 'slides')).length }
    ];

    filterContainer.innerHTML = filters.map(f => `
      <button type="button" class="filter-pill${currentFilter === f.id ? ' active' : ''}" data-filter="${f.id}" aria-pressed="${currentFilter === f.id}">
        <span>${f.label}</span>
        <span class="filter-count">${f.count}</span>
      </button>
    `).join('');
  }

  /* --- Render a compact project card (Home) --- */
  function createProjectCard(repo, immediateVisible) {
    const icon = PROJECT_ICONS[repo.name] || '📁';
    const langColor = LANG_COLORS[repo.language] || '#ccc';
    const contextKey = `project.${repo.name}.context`;
    const context = window.i18n ? window.i18n.t(contextKey) : repo.description;
    const displayContext = (context === contextKey) ? repo.description : context;
    const details = PROJECT_DETAILS[repo.name];

    let compactTechHTML = '';
    if (details && details.techStack) {
      compactTechHTML = `
        <div class="project-tech-stack project-tech-compact">
          ${details.techStack.slice(0, 4).map(tag => `<span class="project-tech-tag">${tag}</span>`).join('')}
        </div>
      `;
    }

    let slidesBtnHTML = '';
    if (details && details.presentation) {
      const btnLabel = t('projects.slides', '📊 Presentazione');
      slidesBtnHTML = `
        <button type="button" class="btn-presentation btn-presentation-sm" data-pdf="${details.presentation}" data-title="${repo.name}">
          <span>${btnLabel}</span>
        </button>
      `;
    }

    const card = document.createElement('article');
    card.className = 'project-card reveal' + (immediateVisible ? ' visible' : '');
    card.innerHTML = `
      <div class="project-header">
        <span class="project-icon" aria-hidden="true">${icon}</span>
        <div class="project-links">
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" aria-label="GitHub: ${repo.name}" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
            </svg>
          </a>
        </div>
      </div>
      <h3 class="project-title">
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a>
      </h3>
      <p class="project-context" data-i18n="${contextKey}">${displayContext}</p>
      ${compactTechHTML}
      <div class="project-card-footer">
        <div class="project-meta">
          ${repo.language ? `
            <span class="project-lang">
              <span class="project-lang-dot" style="background-color: ${langColor}"></span>
              ${repo.language}
            </span>
          ` : ''}
          ${repo.stargazers_count > 0 ? `
            <span class="project-stars">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/>
              </svg>
              ${repo.stargazers_count}
            </span>
          ` : ''}
        </div>
        ${slidesBtnHTML}
      </div>
    `;

    return card;
  }

  /* --- Render an expanded project card (Projects page) --- */
  function createExpandedProjectCard(repo, immediateVisible) {
    const icon = PROJECT_ICONS[repo.name] || '📁';
    const langColor = LANG_COLORS[repo.language] || '#ccc';
    const contextKey = `project.${repo.name}.context`;
    const context = window.i18n ? window.i18n.t(contextKey) : repo.description;
    const displayContext = (context === contextKey) ? repo.description : context;
    const details = PROJECT_DETAILS[repo.name];
    const lang = window.i18n ? window.i18n.getLang() : 'it';

    const card = document.createElement('article');
    card.className = 'project-card-expanded reveal' + (immediateVisible ? ' visible' : '');

    let techStackHTML = '';
    if (details && details.techStack) {
      techStackHTML = `
        <div class="project-tech-stack">
          ${details.techStack.map(tag => `<span class="project-tech-tag">${tag}</span>`).join('')}
        </div>
      `;
    }

    let highlightsHTML = '';
    if (details && details.highlights) {
      const items = details.highlights[lang] || details.highlights.en;
      const title = lang === 'it' ? 'Punti chiave' : 'Key highlights';
      highlightsHTML = `
        <div class="project-highlights">
          <h4>${title}</h4>
          <ul>
            ${items.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    /* Presentation & GitHub action buttons */
    let actionsHTML = '';
    const codeLabel = t('projects.code', 'GitHub ↗');
    if (details && details.presentation) {
      const btnLabel = t('projects.slidesFull', '📊 Vedi Presentazione');
      const basePath = isProjectsPage ? '../' : '';
      actionsHTML = `
        <div class="project-actions">
          <button type="button" class="btn-presentation" data-pdf="${basePath}${details.presentation}" data-title="${repo.name}">
            <span>${btnLabel}</span>
          </button>
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn-project-code">
            ${codeLabel}
          </a>
        </div>
      `;
    } else {
      actionsHTML = `
        <div class="project-actions">
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn-project-code">
            ${codeLabel}
          </a>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="project-header">
        <span class="project-icon" aria-hidden="true">${icon}</span>
        <div class="project-links">
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" aria-label="GitHub: ${repo.name}" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
            </svg>
          </a>
        </div>
      </div>
      <h3 class="project-title">
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a>
      </h3>
      <p class="project-context" data-i18n="${contextKey}">${displayContext}</p>
      ${techStackHTML}
      ${highlightsHTML}
      ${actionsHTML}
      <div class="project-meta">
        ${repo.language ? `
          <span class="project-lang">
            <span class="project-lang-dot" style="background-color: ${langColor}"></span>
            ${repo.language}
          </span>
        ` : ''}
        ${repo.stargazers_count > 0 ? `
          <span class="project-stars">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/>
            </svg>
            ${repo.stargazers_count}
          </span>
        ` : ''}
      </div>
    `;

    return card;
  }

  /* --- Render projects --- */
  function renderProjects(repos, immediateVisible) {
    cachedRepos = repos;
    container.innerHTML = '';

    renderFilters(repos);

    const pinnedRepos = getPinnedRepos(repos);
    const filteredRepos = isProjectsPage
      ? pinnedRepos.filter(r => matchesFilter(r, currentFilter))
      : pinnedRepos.slice(0, 3);

    const createCard = isProjectsPage ? createExpandedProjectCard : createProjectCard;

    filteredRepos.forEach(repo => {
      container.appendChild(createCard(repo, immediateVisible));
    });

    if (!immediateVisible) {
      requestAnimationFrame(() => {
        container.querySelectorAll('.reveal').forEach(el => {
          el.classList.add('visible');
        });
      });
    }
  }

  /* --- Session cache helpers --- */
  function loadSessionRepos() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
        return parsed.repos;
      }
    } catch (_) {
      /* Ignore storage errors */
    }
    return null;
  }

  function saveSessionRepos(repos) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({
        timestamp: Date.now(),
        repos: repos
      }));
    } catch (_) {
      /* Ignore storage errors */
    }
  }

  /* --- Fetch from GitHub API (with memory + session caching) --- */
  async function fetchRepos() {
    const sessionCached = loadSessionRepos();
    if (sessionCached) {
      renderProjects(sessionCached, false);
      return;
    }

    try {
      const response = await fetch('https://api.github.com/users/NicoFava/repos?per_page=30&sort=updated');
      if (!response.ok) throw new Error('API error ' + response.status);
      const repos = await response.json();
      saveSessionRepos(repos);
      renderProjects(repos, false);
    } catch (err) {
      console.warn('GitHub API fetch failed, using fallback data:', err.message);
      renderProjects(FALLBACK_DATA, false);
    }
  }

  /* --- Filter click delegation --- */
  if (filterContainer) {
    filterContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      const nextFilter = btn.getAttribute('data-filter');
      if (nextFilter && nextFilter !== currentFilter) {
        currentFilter = nextFilter;
        renderProjects(cachedRepos || FALLBACK_DATA, true);
      }
    });
  }

  /* --- Init --- */
  document.addEventListener('DOMContentLoaded', fetchRepos);

  /* --- PDF Presentation Modal (Desktop & Mobile friendly) --- */
  function updatePdfModalLabels() {
    const modal = document.getElementById('pdf-modal');
    if (!modal) return;

    const openTabBtn = modal.querySelector('.pdf-open-tab');
    const downloadBtn = modal.querySelector('.pdf-download');
    const closeBtn = modal.querySelector('.pdf-modal-close');

    if (openTabBtn) openTabBtn.textContent = t('pdf.openTab', '↗ Nuova scheda');
    if (downloadBtn) downloadBtn.textContent = t('pdf.download', '⬇ Scarica');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('pdf.close', 'Chiudi'));
  }

  function createPdfModal() {
    if (document.getElementById('pdf-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'pdf-modal';
    modal.className = 'pdf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pdf-modal-title');
    modal.innerHTML = `
      <div class="pdf-modal-backdrop"></div>
      <div class="pdf-modal-container">
        <div class="pdf-modal-header">
          <h3 class="pdf-modal-title" id="pdf-modal-title"></h3>
          <div class="pdf-modal-controls">
            <a class="pdf-modal-action pdf-open-tab" href="#" target="_blank" rel="noopener noreferrer"></a>
            <a class="pdf-modal-action pdf-download" href="#" download></a>
            <button type="button" class="pdf-modal-close" aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div class="pdf-modal-body">
          <iframe class="pdf-modal-iframe" title="PDF Presentation"></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    updatePdfModalLabels();

    const backdrop = modal.querySelector('.pdf-modal-backdrop');
    const closeBtn = modal.querySelector('.pdf-modal-close');

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        const iframe = modal.querySelector('.pdf-modal-iframe');
        if (iframe) iframe.src = '';
      }, 300);
      if (lastTriggerBtn && typeof lastTriggerBtn.focus === 'function') {
        lastTriggerBtn.focus();
      }
    }

    backdrop.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  function openPdfModal(pdfUrl, title, triggerBtn) {
    lastTriggerBtn = triggerBtn || null;
    createPdfModal();
    updatePdfModalLabels();

    const modal = document.getElementById('pdf-modal');
    const iframe = modal.querySelector('.pdf-modal-iframe');
    const titleEl = modal.querySelector('.pdf-modal-title');
    const openTabBtn = modal.querySelector('.pdf-open-tab');
    const downloadBtn = modal.querySelector('.pdf-download');
    const closeBtn = modal.querySelector('.pdf-modal-close');

    const safeUrl = encodeURI(pdfUrl);
    titleEl.textContent = title.replace(/-/g, ' ');
    iframe.src = safeUrl;
    if (openTabBtn) openTabBtn.href = safeUrl;
    if (downloadBtn) downloadBtn.href = safeUrl;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  /* Delegate click events for presentation buttons */
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-presentation');
    if (btn) {
      e.preventDefault();
      openPdfModal(btn.dataset.pdf, btn.dataset.title, btn);
    }
  });

  /* --- Re-render instantaneously from cachedRepos on language change --- */
  window.addEventListener('langchange', function () {
    updatePdfModalLabels();
    if (!container) return;
    renderProjects(cachedRepos || FALLBACK_DATA, true);
  });
})();
