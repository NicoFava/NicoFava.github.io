/* ===================================================================
   TEACHING.JS — Bilingual Academic Notes & Lab Reports Archive
   Powered by NicoFava/Latex with real figure galleries, professor
   credits, expandable syllabi/lab summaries, search & in-site PDFs.
   =================================================================== */

(function () {
  'use strict';

  const notesContainer = document.getElementById('teaching-notes-grid');
  const labsContainer = document.getElementById('teaching-labs-list');
  const labsFilters = document.getElementById('teaching-labs-filters');
  const labsSearch = document.getElementById('teaching-labs-search');
  if (!notesContainer && !labsContainer) return;

  const COURSE_NOTES = [
    {
      id: 'nucleare',
      typeIt: 'APPUNTI CORSO · 18 LEZIONI',
      typeEn: 'COURSE NOTES · 18 LECTURES',
      profIt: 'Appunti del corso del Prof. Andreazza (UniMi)',
      profEn: 'Lecture notes from Prof. Andreazza\'s course (UniMi)',
      size: '17.8 MB · PDF + .tex',
      titleIt: 'Istituzioni di Fisica Nucleare e Subnucleare',
      titleEn: 'Nuclear & Subnuclear Physics',
      descIt: 'Appunti completi in LaTeX seguendo le lezioni del Prof. Andreazza: struttura nucleare, tavola dei nuclidi, decadimenti, interazioni fondamentali, modello a quark e Modello Standard.',
      descEn: 'Complete LaTeX notes from Prof. Andreazza\'s lectures: nuclear structure, chart of nuclides, radioactive decays, fundamental interactions, quark model, and Standard Model.',
      topicsIt: [
        'Struttura nucleare, formula di Bethe-Weizsäcker e tavola dei nuclidi',
        'Decadimenti α (Gamow), β (Fermi), γ, fissione, fusione e modello a shell',
        'Equazione di Klein-Gordon, potenziale di Yukawa e simmetrie discrete',
        'Stranezza, modello a quark, QCD e introduzione al Modello Standard'
      ],
      topicsEn: [
        'Nuclear structure, Bethe-Weizsäcker mass formula, and chart of nuclides',
        'Alpha (Gamow), beta (Fermi), and gamma decays, fission, fusion, and shell model',
        'Klein-Gordon equation, Yukawa potential, and discrete symmetries',
        'Strangeness, quark model, QCD, and introduction to the Standard Model'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/nucleare_nuclidi.jpg',
          shortIt: 'Tavola dei nuclidi (BNL)',
          shortEn: 'Chart of nuclides (BNL)',
          captionIt: 'Tavola dei nuclidi e valle di stabilità nucleare dagli appunti del corso del Prof. Andreazza.',
          captionEn: 'Chart of nuclides and valley of nuclear stability from Prof. Andreazza\'s lecture notes.'
        },
        {
          src: '../assets/img/previews/teaching/nucleare_sm.jpg',
          shortIt: 'Modello Standard',
          shortEn: 'Standard Model table',
          captionIt: 'Tabella riassuntiva del Modello Standard delle particelle elementari (quark, leptoni, bosoni di gauge e bosone di Higgs).',
          captionEn: 'Summary table of the Standard Model of elementary particles (quarks, leptons, gauge bosons, and the Higgs boson).'
        }
      ],
      latexPdf: 'Istituzioni_di_Fisica_Nucleare_e_SubNucleare/main.pdf'
    },
    {
      id: 'elettrodeboli',
      typeIt: 'APPUNTI MAGISTRALE · 20 LEZIONI',
      typeEn: 'MSC NOTES · 20 LECTURES',
      profIt: 'Appunti del corso del Prof. Francesco Ragusa (UniMi)',
      profEn: 'Lecture notes from Prof. Francesco Ragusa\'s course (UniMi)',
      size: '6.8 MB · PDF + .tex',
      titleIt: 'Interazioni Elettrodeboli',
      titleEn: 'Electroweak Interactions',
      descIt: 'Appunti completi delle 20 lezioni del Prof. Francesco Ragusa: meccanica quantistica relativistica (KG e Dirac), QFT, teoria di Fermi, violazione C/CP, correnti neutre, unificazione SU(2)L × U(1)Y e meccanismo di Higgs.',
      descEn: 'Complete notes across 20 lectures by Prof. Francesco Ragusa: relativistic QM (KG & Dirac), QFT, Fermi theory, C/CP violation, neutral currents, SU(2)L × U(1)Y unification, and the Higgs mechanism.',
      topicsIt: [
        'Equazioni di Klein-Gordon e Dirac, quantizzazione dei campi e teorema di Noether',
        'Teoria di Fermi del decadimento β, struttura V-A e violazione di C e CP',
        'Fattori di forma, fisica dei neutrini, quark e correnti neutre',
        'Modello di Glashow-Weinberg-Salam e meccanismo di Higgs'
      ],
      topicsEn: [
        'Klein-Gordon & Dirac equations, field quantization, and Noether\'s theorem',
        'Fermi theory of β decay, V-A structure, and C/CP violation',
        'Form factors, neutrino physics, quarks, and weak neutral currents',
        'Glashow-Weinberg-Salam electroweak unification and the Higgs mechanism'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/higgs_mechanism.svg',
          shortIt: 'Meccanismo di Higgs',
          shortEn: 'Higgs mechanism',
          captionIt: 'Potenziale di Higgs V(φ) = −μ²|φ|² + λ|φ|⁴ e rottura spontanea della simmetria SU(2)L × U(1)Y → U(1)EM con generazione delle masse di W± e Z⁰.',
          captionEn: 'Higgs potential V(φ) = −μ²|φ|² + λ|φ|⁴ and spontaneous symmetry breaking SU(2)L × U(1)Y → U(1)EM generating W± and Z⁰ masses.'
        }
      ],
      latexPdf: 'Interazioni_Elettrodeboli_Appunti/Interazioni_Elettrodeboli_Appunti.pdf'
    },
    {
      id: 'esercizi',
      typeIt: 'ESERCIZIARIO · FISICA MODERNA',
      typeEn: 'PROBLEM SET · MODERN PHYSICS',
      profIt: 'Esercizi svolti · Fisica Nucleare e Rivelatori',
      profEn: 'Worked problems · Nuclear & Detector Physics',
      size: '3.4 MB · PDF + .tex',
      titleIt: 'Raccolta di Esercizi Svolti',
      titleEn: 'Solved Physics Exercises',
      descIt: 'Raccolta commentata di problemi svolti con passaggi completi, stime numeriche e grafici su perdita di energia (Bethe-Bloch), cinematica relativistica degli urti e fisica dei rivelatori.',
      descEn: 'Worked problem set with complete derivations, numerical estimates, and figures on Bethe-Bloch energy loss, relativistic collision kinematics, and detector physics.',
      topicsIt: [
        'Calcoli di perdita di energia dE/dx (curva di Bethe-Bloch) e range',
        'Soglie cinematiche, decadimenti a 2 e 3 corpi e invarianti di Mandelstam',
        'Esercizi numerici su attenuazione fotoni ed efficienza di rivelazione'
      ],
      topicsEn: [
        'Bethe-Bloch stopping power dE/dx and particle range calculations',
        'Kinematic thresholds, 2- and 3-body decays, and Mandelstam invariants',
        'Photon attenuation and detector efficiency numerical problems'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/esercizi.jpg',
          shortIt: 'Curva di Bethe-Bloch',
          shortEn: 'Bethe-Bloch curve',
          captionIt: 'Curva di perdita di energia Bethe-Bloch dalla raccolta di esercizi svolti su interazione radiazione-materia.',
          captionEn: 'Bethe-Bloch stopping power curve from the solved radiation-matter interaction problem set.'
        }
      ],
      latexPdf: 'Relazioni/esercizi/main.pdf'
    }
  ];

  const LAB_REPORTS = [
    {
      id: 'LAB-01',
      cat: 'nuclear',
      catIt: 'Nucleare (BSc)',
      catEn: 'Nuclear (BSc)',
      titleIt: 'Effetto Compton e Sezione d\'Urto Differenziale',
      titleEn: 'Compton Scattering & Differential Cross-Section',
      summaryIt: 'Misura dello spettro gamma diffuso (¹³⁷Cs) da 0° a 120° con rivelatore NaI(Tl), calibrazione energetica e dell\'efficienza fotopicco, e verifica della formula di Klein-Nishina supportata da simulazione Monte Carlo.',
      summaryEn: 'Scattered gamma spectrum measurement (¹³⁷Cs, 0°–120°) with a NaI(Tl) detector, energy/photopeak efficiency calibration, and Klein-Nishina verification backed by Monte Carlo simulation.',
      tags: ['¹³⁷Cs', 'NaI(Tl)', 'Klein-Nishina', 'Monte Carlo'],
      size: '9.2 MB',
      preview: '../assets/img/previews/projects/mc_compton_2.jpg',
      captionIt: 'Sezione d\'urto differenziale Compton a 45° con separazione dei contributi d\'errore σ_ΔΩ, σ_x, σ_Ni e σ_Ns.',
      captionEn: 'Compton differential cross-section at 45° separating individual error contributions σ_ΔΩ, σ_x, σ_Ni, and σ_Ns.',
      latexPdf: 'Relazioni/effetto-compton/main.pdf',
      codeUrl: 'https://github.com/NicoFava/MC-Nuclear-Scattering'
    },
    {
      id: 'LAB-02',
      cat: 'nuclear',
      catIt: 'Nucleare (BSc)',
      catEn: 'Nuclear (BSc)',
      titleIt: 'Misura della Vita Media dei Muoni Cosmici',
      titleEn: 'Cosmic Muon Lifetime Measurement',
      summaryIt: 'Acquisizione dei tempi di decadimento di muoni cosmici arrestati in scintillatore plastico e piombo, con fit esponenziale del segnale e stima della componente di cattura nucleare dei μ⁻.',
      summaryEn: 'Decay time measurement of stopped cosmic muons in plastic scintillator and lead, extracting the lifetime via exponential fitting and estimating μ⁻ nuclear capture.',
      tags: ['Muoni Cosmici', 'Scintillatori', 'Fit Esponenziale'],
      size: '0.4 MB',
      preview: '../assets/img/previews/teaching/muoni.png',
      captionIt: 'Istogramma dei tempi di decadimento dei muoni cosmici con fit esponenziale + fondo costante.',
      captionEn: 'Cosmic muon decay time distribution with exponential + flat background fit.',
      latexPdf: 'Relazioni/vita-media-muoni/main.pdf'
    },
    {
      id: 'LAB-03',
      cat: 'nuclear',
      catIt: 'Fisica Moderna',
      catEn: 'Modern Physics',
      titleIt: 'Esperimento di Millikan (Quantizzazione della Carica)',
      titleEn: 'Millikan Oil-Drop Experiment',
      summaryIt: 'Misura della carica elementare e mediante osservazione del moto di goccioline d\'olio in campo elettrico e gravitazionale, con correzione di Cunningham per la viscosità dell\'aria.',
      summaryEn: 'Measurement of the elementary charge e from oil droplets drifting under gravity and electric fields, including Cunningham slip correction.',
      tags: ['Carica Elementare', 'Stokes', 'Analisi Errori'],
      size: '1.5 MB',
      preview: '../assets/img/previews/teaching/millikan.png',
      captionIt: 'Distribuzione delle cariche misurate sulle goccioline con evidenza dei multipli interi della carica elementare.',
      captionEn: 'Measured droplet charges showing quantization in integer multiples of the elementary charge.',
      latexPdf: 'Relazioni/esperimento-millikan/main.pdf'
    },
    {
      id: 'LAB-04',
      cat: 'nuclear',
      catIt: 'Nucleare (BSc)',
      catEn: 'Nuclear (BSc)',
      titleIt: 'Ottimizzazione della Scelta del Bersaglio (Compton)',
      titleEn: 'Target Material Selection for Compton Scattering',
      summaryIt: 'Studio preliminare sulla scelta dello spessore e del materiale del bersaglio (Rame vs Alluminio) per massimizzare il rapporto segnale Compton / autoassorbimento fotoelettrico.',
      summaryEn: 'Preliminary study optimizing target material and thickness (Copper vs Aluminum) to maximize Compton yield over photoelectric self-absorption.',
      tags: ['Attenuazione γ', 'Ottimizzazione Setup'],
      size: '0.1 MB',
      preview: '../assets/img/previews/teaching/bersaglio.png',
      captionIt: 'Andamento dell\'attenuazione e resa di scattering in funzione dello spessore del bersaglio in Rame.',
      captionEn: 'Attenuation and scattering yield versus Copper target thickness.',
      latexPdf: 'Relazioni/scelta-bersaglio/main.pdf'
    },
    {
      id: 'LAB-05',
      cat: 'optics',
      catIt: 'Ottica',
      catEn: 'Optics',
      titleIt: 'Interferometro di Michelson',
      titleEn: 'Michelson Interferometer',
      summaryIt: 'Calibrazione dell\'interferometro di Michelson con sorgente laser He-Ne, misura della lunghezza d\'onda tramite conteggio di frange e determinazione dell\'indice di rifrazione dell\'aria al variare della pressione.',
      summaryEn: 'Michelson interferometer calibration with a He-Ne laser, wavelength measurement via fringe counting, and refractive index of air vs pressure.',
      tags: ['Laser He-Ne', 'Interferometria', 'Indice Rifrazione'],
      size: '5.2 MB',
      preview: '../assets/img/previews/teaching/michelson.png',
      captionIt: 'Relazione lineare tra variazione di pressione e numero di frange contate nell\'interferometro di Michelson.',
      captionEn: 'Linear relation between air pressure variation and counted interference fringes.',
      latexPdf: 'Relazioni/interferometro-michelson/main.pdf'
    },
    {
      id: 'LAB-06',
      cat: 'optics',
      catIt: 'Ottica',
      catEn: 'Optics',
      titleIt: 'Reticolo Olografico di Diffrazione',
      titleEn: 'Holographic Diffraction Grating',
      summaryIt: 'Caratterizzazione spettrale e misura del passo di un reticolo di diffrazione olografico tramite spettrometro a goniometro, con analisi dettagliata delle incertezze sistematiche angolari.',
      summaryEn: 'Spectral characterization and groove-spacing measurement of a holographic diffraction grating using a goniometer spectrometer, including angular systematic analysis.',
      tags: ['Diffrazione', 'Spettrometro', 'Sistematiche'],
      size: '17.0 MB',
      preview: '../assets/img/previews/teaching/grating.jpg',
      captionIt: 'Risultati sperimentali degli ordini di diffrazione e confronto con il passo nominale del reticolo.',
      captionEn: 'Experimental diffraction order measurements compared against nominal grating spacing.',
      latexPdf: 'Relazioni/holographic-grating/main.pdf'
    },
    {
      id: 'LAB-07',
      cat: 'optics',
      catIt: 'Ottica',
      catEn: 'Optics',
      titleIt: 'Misura della Velocità della Luce (Celeritas)',
      titleEn: 'Speed of Light Measurement (Foucault Method)',
      summaryIt: 'Implementazione moderna del metodo dello specchio rotante di Foucault per determinare c in aria, con analisi completa dell\'allineamento ottico e della propagazione degli errori geometrici.',
      summaryEn: 'Modern implementation of Foucault\'s rotating-mirror method to measure the speed of light in air, with full optical alignment and geometric error propagation.',
      tags: ['Metodo Foucault', 'Specchio Rotante', 'Ottica'],
      size: '0.7 MB',
      preview: '../assets/img/previews/teaching/celeritas.jpg',
      captionIt: 'Schema dell\'apparato sperimentale a specchio rotante utilizzato per la misura di c.',
      captionEn: 'Experimental rotating-mirror apparatus used to measure the speed of light.',
      latexPdf: 'Relazioni/celeritas/main.pdf'
    },
    {
      id: 'LAB-08',
      cat: 'optics',
      catIt: 'Elettronica',
      catEn: 'Electronics',
      titleIt: 'Caratterizzazione Circuiti RC, LR e Filtri',
      titleEn: 'RC, LR Circuits & Filter Characterization',
      summaryIt: 'Analisi nel dominio del tempo (carica/scarica esponenziale) e in frequenza (diagrammi di Bode e frequenza di taglio) di circuiti passivi RC e LR acquisiti con oscilloscopio digitale.',
      summaryEn: 'Time-domain (exponential charge/discharge) and frequency-domain (Bode plots and cutoff frequency) characterization of passive RC and LR circuits via digital oscilloscope.',
      tags: ['Oscilloscopio', 'RC / LR', 'Bode'],
      size: '0.4 MB',
      preview: '../assets/img/previews/teaching/elettronica.png',
      captionIt: 'Curva di scarica esponenziale acquisita all\'oscilloscopio con estrazione della costante di tempo τ.',
      captionEn: 'Oscilloscope exponential discharge curve with fitted time constant τ.',
      latexPdf: 'Relazioni/elettronica/main.pdf'
    },
    {
      id: 'LAB-09',
      cat: 'mechanics',
      catIt: 'Meccanica',
      catEn: 'Mechanics',
      titleIt: 'Moto Oscillatorio Smorzato',
      titleEn: 'Damped Harmonic Oscillator',
      summaryIt: 'Studio sperimentale di un sistema massa-molla soggetto a smorzamento viscoso e attrito radente, con estrazione della pulsazione propria e del coefficiente di smorzamento dal fit di a(t).',
      summaryEn: 'Experimental study of a damped mass-spring system extracting natural angular frequency and damping coefficient from a(t) time series.',
      tags: ['Oscillatore', 'Smorzamento', 'Fit Non-Lineare'],
      size: '0.5 MB',
      preview: '../assets/img/previews/teaching/oscillatore.png',
      captionIt: 'Serie temporale dell\'accelerazione a(t) per il sistema massa-molla (47 g) con inviluppo di smorzamento.',
      captionEn: 'Acceleration time series a(t) for the 47 g mass-spring oscillator with damping envelope.',
      latexPdf: 'Relazioni/moto-oscillatorio-smorzato/main.pdf'
    },
    {
      id: 'LAB-10',
      cat: 'mechanics',
      catIt: 'Acustica',
      catEn: 'Acoustics',
      titleIt: 'Tubo di Kundt e Modi Normali Acustici',
      titleEn: 'Kundt\'s Tube & Acoustic Normal Modes',
      summaryIt: 'Misura delle frequenze di risonanza e dei modi normali stazionari in una colonna d\'aria per determinare la velocità del suono e il fattore di qualità Q della cavità.',
      summaryEn: 'Measurement of standing-wave resonant frequencies and normal modes in an air column to determine the speed of sound and cavity quality factor Q.',
      tags: ['Onde Stazionarie', 'Risonanza', 'Velocità del Suono'],
      size: '0.6 MB',
      preview: '../assets/img/previews/teaching/kundt.png',
      captionIt: 'Profilo spaziale del quarto modo normale acustico misurato lungo il Tubo di Kundt.',
      captionEn: 'Spatial profile of the 4th acoustic normal mode measured along Kundt\'s tube.',
      latexPdf: 'Relazioni/tubo-kundt/main.pdf'
    }
  ];

  let activeCat = 'all';
  let searchQuery = '';
  let openLabId = 'LAB-01'; // Compton starts expanded so visitors immediately see the rich preview

  function t(key, fallback) {
    if (window.i18n && window.i18n.t) {
      const val = window.i18n.t(key);
      return val !== key ? val : (fallback || key);
    }
    return fallback || key;
  }

  function getLang() {
    return (window.i18n && window.i18n.getLang) ? window.i18n.getLang() : 'it';
  }

  function renderNotes() {
    if (!notesContainer) return;
    const lang = getLang();

    notesContainer.innerHTML = COURSE_NOTES.map(note => {
      const title = lang === 'en' ? note.titleEn : note.titleIt;
      const type = lang === 'en' ? note.typeEn : note.typeIt;
      const prof = lang === 'en' ? note.profEn : note.profIt;
      const desc = lang === 'en' ? note.descEn : note.descIt;
      const topics = lang === 'en' ? note.topicsEn : note.topicsIt;
      const fig = note.figures[0];
      const figShort = lang === 'en' ? fig.shortEn : fig.shortIt;
      const figCap = lang === 'en' ? fig.captionEn : fig.captionIt;
      const countText = note.figures.length > 1
        ? `${note.figures.length} ${lang === 'en' ? 'figures' : 'figure'}`
        : t('projects.zoomPlot', 'Ingrandisci');

      const folder = note.latexPdf.split('/').slice(0, -1).join('/');
      const texUrl = window.SiteViewer ? window.SiteViewer.latexTreeUrl(folder) : 'https://github.com/NicoFava/Latex';

      return `
        <article class="note-card">
          <button type="button" class="project-figure-btn" data-note-zoom="${note.id}" aria-label="${title} — ${t('projects.zoomPlot', 'Ingrandisci')}">
            <div class="project-figure-stage">
              <img src="${fig.src}" alt="${figCap}" loading="lazy" decoding="async">
            </div>
            <div class="project-figure-bar">
              <span><strong>FIG.</strong> ${figShort}</span>
              <span class="project-figure-count">${countText}</span>
            </div>
          </button>
          <div class="note-card-body">
            <div class="note-meta">
              <span class="note-meta-type">${type}</span>
              <span class="note-meta-size">${note.size}</span>
            </div>
            <h3 class="note-title">${title}</h3>
            <div class="note-course-prof">${prof}</div>
            <p class="note-desc">${desc}</p>
            <button type="button" class="note-topics-toggle" data-toggle-topics="${note.id}" aria-expanded="false">
              <span>${t('teaching.notes.showTopics', 'Mostra argomenti trattati')}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="note-topics-list" id="topics-${note.id}">
              ${topics.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <div class="project-actions">
              <button type="button" class="btn-doc" data-latex-pdf="${note.latexPdf}" data-pdf-title="${title}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span>${t('teaching.labs.openPdf', 'Apri PDF nel sito')}</span>
              </button>
              <a href="${texUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-secondary">
                ${t('projects.texSource', 'Sorgente .tex ↗')}
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderLabFilters() {
    if (!labsFilters) return;
    const defs = [
      { id: 'all', label: t('teaching.labs.filter.all', 'Tutte') },
      { id: 'nuclear', label: t('teaching.labs.filter.nuclear', 'Nucleare & Moderna') },
      { id: 'optics', label: t('teaching.labs.filter.optics', 'Ottica & Elettronica') },
      { id: 'mechanics', label: t('teaching.labs.filter.mechanics', 'Meccanica & Acustica') }
    ];

    labsFilters.innerHTML = defs.map(f => {
      const count = f.id === 'all' ? LAB_REPORTS.length : LAB_REPORTS.filter(l => l.cat === f.id).length;
      return `
        <button type="button" class="filter-pill${activeCat === f.id ? ' active' : ''}" data-cat="${f.id}" aria-pressed="${activeCat === f.id}">
          <span>${f.label}</span>
          <span class="filter-count">[${count}]</span>
        </button>
      `;
    }).join('');
  }

  function renderLabs() {
    if (!labsContainer) return;
    renderLabFilters();

    const lang = getLang();
    const q = searchQuery.trim().toLowerCase();

    const filtered = LAB_REPORTS.filter(item => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!q) return true;
      const hay = [
        item.id, item.titleIt, item.titleEn,
        item.summaryIt, item.summaryEn,
        item.catIt, item.catEn,
        ...(item.tags || [])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      labsContainer.innerHTML = `<div class="lab-empty">${t('teaching.labs.empty', 'Nessuna relazione trovata.')}</div>`;
      return;
    }

    labsContainer.innerHTML = filtered.map(item => {
      const isOpen = openLabId === item.id;
      const title = lang === 'en' ? item.titleEn : item.titleIt;
      const cat = lang === 'en' ? item.catEn : item.catIt;
      const summary = lang === 'en' ? item.summaryEn : item.summaryIt;
      const cap = lang === 'en' ? item.captionEn : item.captionIt;
      const folder = item.latexPdf.split('/').slice(0, -1).join('/');
      const texUrl = window.SiteViewer ? window.SiteViewer.latexTreeUrl(folder) : 'https://github.com/NicoFava/Latex';

      return `
        <div class="lab-row${isOpen ? ' open' : ''}" data-lab-id="${item.id}">
          <button type="button" class="lab-row-header" aria-expanded="${isOpen}" aria-controls="panel-${item.id}">
            <span class="lab-row-id">${item.id}</span>
            <span class="lab-row-title">${title}</span>
            <span class="lab-row-cat">${cat} · ${item.size}</span>
            <span class="lab-row-chevron">
              <span>${t('teaching.labs.preview', 'Anteprima')}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          </button>
          <div class="lab-row-panel" id="panel-${item.id}">
            <button type="button" class="lab-preview-btn" data-lab-zoom="${item.id}" aria-label="${title} — ${t('projects.zoomPlot', 'Ingrandisci')}">
              <img src="${item.preview}" alt="${cap}" loading="lazy" decoding="async">
              <div class="lab-preview-cap">FIG. ${item.id} · ${t('projects.zoomPlot', 'Ingrandisci plot')}</div>
            </button>
            <div class="lab-panel-details">
              <p class="lab-panel-summary">${summary}</p>
              <div class="lab-panel-meta">
                ${item.tags.map(tag => `<span class="project-tech-tag">${tag}</span>`).join('')}
              </div>
              <div class="project-actions" style="border-top:none;padding-top:0.25rem;margin-top:0;">
                <button type="button" class="btn-doc" data-latex-pdf="${item.latexPdf}" data-pdf-title="${title}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                  <span>${t('teaching.labs.openPdf', 'Apri PDF nel sito')} (${item.size})</span>
                </button>
                <a href="${texUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-secondary">
                  ${t('projects.texSource', 'Sorgente .tex ↗')}
                </a>
                ${item.codeUrl ? `<a href="${item.codeUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-warm">${t('projects.code', 'GitHub ↗')}</a>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (notesContainer) {
    notesContainer.addEventListener('click', function (e) {
      const toggleBtn = e.target.closest('[data-toggle-topics]');
      if (toggleBtn) {
        const id = toggleBtn.getAttribute('data-toggle-topics');
        const list = document.getElementById('topics-' + id);
        if (!list) return;
        const willOpen = !list.classList.contains('open');
        list.classList.toggle('open', willOpen);
        toggleBtn.setAttribute('aria-expanded', String(willOpen));
        toggleBtn.querySelector('span').textContent = willOpen
          ? t('teaching.notes.hideTopics', 'Nascondi argomenti')
          : t('teaching.notes.showTopics', 'Mostra argomenti trattati');
        return;
      }

      const zoomBtn = e.target.closest('[data-note-zoom]');
      if (zoomBtn && window.SiteViewer) {
        const note = COURSE_NOTES.find(n => n.id === zoomBtn.getAttribute('data-note-zoom'));
        if (!note || !note.figures) return;
        const lang = getLang();
        window.SiteViewer.openFigures({
          title: lang === 'en' ? note.titleEn : note.titleIt,
          figures: note.figures.map(f => ({
            src: f.src,
            captionIt: f.captionIt,
            captionEn: f.captionEn
          })),
          index: 0,
          triggerEl: zoomBtn
        });
      }
    });
  }

  if (labsContainer) {
    labsContainer.addEventListener('click', function (e) {
      const zoomBtn = e.target.closest('[data-lab-zoom]');
      if (zoomBtn && window.SiteViewer) {
        const item = LAB_REPORTS.find(l => l.id === zoomBtn.getAttribute('data-lab-zoom'));
        if (!item) return;
        const lang = getLang();
        window.SiteViewer.openFigures({
          title: lang === 'en' ? item.titleEn : item.titleIt,
          figures: [{ src: item.preview, captionIt: item.captionIt, captionEn: item.captionEn }],
          index: 0,
          triggerEl: zoomBtn
        });
        return;
      }

      const hdr = e.target.closest('.lab-row-header');
      if (hdr) {
        const row = hdr.closest('.lab-row');
        const id = row.getAttribute('data-lab-id');
        openLabId = (openLabId === id) ? null : id;
        renderLabs();
      }
    });
  }

  if (labsFilters) {
    labsFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      renderLabs();
    });
  }

  if (labsSearch) {
    labsSearch.addEventListener('input', function () {
      searchQuery = this.value;
      renderLabs();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderNotes();
    renderLabs();
  });

  window.addEventListener('langchange', function () {
    renderNotes();
    renderLabs();
  });
})();
