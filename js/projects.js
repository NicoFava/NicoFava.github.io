/* ===================================================================
   PROJECTS.JS — Scientific Portfolio with Real Plots, Lightbox & PDFs
   11 curated projects (Code + Geant4/HEP Studies from NicoFava/Latex)
   - Home mode: 3 featured cards (IceCube, Higgs Production, JUNO Thesis)
   - Projects page: all 11 projects, category filters, plot lightbox,
     and in-site PDF viewer (slides, thesis, reports).
   =================================================================== */

(function () {
  'use strict';

  const CACHE_KEY = 'nf_github_repos_v2';
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const LANG_COLORS = {
    'Python': '#3572A5',
    'C++': '#f34b7d',
    'Geant4 / C++': '#e59a38',
    'LaTeX / Beamer': '#3D6117',
    'Jupyter Notebook': '#F37626'
  };

  /* --- Master Catalog (11 projects; top 3 featured on Home) --- */
  const PROJECTS = [
    {
      id: 'icecube-neutrino-analysis',
      repoName: 'icecube-neutrino-analysis',
      featured: true,
      codeTag: 'ASTROPARTICLES · ICECUBE',
      categories: ['hep', 'python', 'docs'],
      language: 'Python',
      githubUrl: 'https://github.com/NicoFava/icecube-neutrino-analysis',
      title: {
        it: 'Ricerca Sorgenti di Neutrini — IceCube (14 anni)',
        en: 'Astrophysical Neutrino Sources — IceCube (14 yrs)'
      },
      summary: {
        it: 'Analisi di massima verosimiglianza unbinned (SkyLLH) su 14 anni di dati IceCube Tracks per la ricerca di sorgenti puntiformi (NGC 1068, TXS 0506+056), con mappe celesti HEALPix e stima del fondo tramite scrambling Monte Carlo.',
        en: 'Unbinned maximum likelihood analysis (SkyLLH) on 14 years of IceCube Tracks data targeting astrophysical point sources (NGC 1068, TXS 0506+056), with HEALPix skymaps and Monte Carlo background scrambling.'
      },
      techStack: ['Python', 'SkyLLH', 'HEALPix', 'Astropy', 'NumPy'],
      highlights: {
        it: [
          'Analisi statistica unbinned con stima del Test Statistic (TS) su sorgenti candidate',
          'Mappe del cielo HEALPix e caratterizzazione della dipendenza energia-declinazione',
          'Generazione del fondo mediante scrambling in ascensione retta e correzione look-elsewhere',
          'Studio della distribuzione di TS e significatività statistica locale/globale'
        ],
        en: [
          'Unbinned likelihood analysis and Test Statistic (TS) estimation for candidate sources',
          'HEALPix skymaps characterizing event distributions and energy-declination response',
          'Background estimation via RA scrambling and look-elsewhere effect correction',
          'TS distribution study and local/global p-value evaluation'
        ]
      },
      figures: [
        {
          file: 'icecube_2.jpg',
          shortIt: 'Likelihood scan spaziale',
          shortEn: 'Spatial likelihood scan',
          captionIt: 'Scan spaziale della funzione di massima verosimiglianza (Test Statistic) attorno alle sorgenti candidate di neutrini astrofisici.',
          captionEn: 'Spatial maximum-likelihood Test Statistic scan around candidate astrophysical neutrino sources.'
        },
        {
          file: 'icecube_detector.jpg',
          shortIt: 'Il rivelatore IceCube',
          shortEn: 'The IceCube detector',
          captionIt: 'Struttura del rivelatore IceCube nel ghiaccio antartico del Polo Sud (1 km³ strumentato con moduli ottici digitali DOM).',
          captionEn: 'Layout of the IceCube Neutrino Observatory in Antarctic ice at the South Pole (1 km³ instrumented with DOMs).'
        },
        {
          file: 'icecube_1.jpg',
          shortIt: 'Skymap eventi & sorgenti',
          shortEn: 'Event skymap & sources',
          captionIt: 'Mappa celeste HEALPix dei 14 anni di eventi traccia IceCube con evidenziate le posizioni di NGC 1068 e TXS 0506+056.',
          captionEn: 'HEALPix skymap of 14 years of IceCube track events highlighting NGC 1068 and TXS 0506+056.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          localPdf: 'assets/docs/ICECUBE.pdf',
          title: 'IceCube Neutrino Point-Source Search — Slides'
        }
      ]
    },
    {
      id: 'higgs-production-analysis',
      repoName: 'higgs-production-analysis',
      featured: true,
      codeTag: 'HEP · ATLAS & MADGRAPH',
      categories: ['hep', 'python', 'docs'],
      language: 'Python',
      githubUrl: 'https://github.com/NicoFava/higgs-production-analysis',
      title: {
        it: 'Meccanismi di Produzione del Bosone di Higgs',
        en: 'Higgs Boson Production Mechanisms'
      },
      summary: {
        it: 'Simulazione Monte Carlo (MadGraph5, Pythia8, Delphes) delle topologie di produzione del Bosone di Higgs a LHC (ggF, VBF, WH, ZH) e identificazione "blind" su campioni ATLAS Open Data nel canale H → ZZ* → 4ℓ.',
        en: 'Monte Carlo simulation (MadGraph5, Pythia8, Delphes) of LHC Higgs production modes (ggF, VBF, WH, ZH) and blind mechanism identification on ATLAS Open Data in the H → ZZ* → 4ℓ channel.'
      },
      techStack: ['Python', 'MadGraph5', 'Pythia8', 'Delphes', 'PyROOT'],
      highlights: {
        it: [
          'Generazione eventi parton-level, hadronizzazione e risposta del rivelatore per ggF, VBF, WH e ZH',
          'Separazione cinematica tramite m_jj, Δη_jj, p_T(H), massa trasversa W e massa dileptonica Z',
          'Identificazione blind di 4 campioni incogniti di ATLAS Open Data',
          'Ricostruzione del picco di massa invariante a 4 leptoni intorno a 125 GeV'
        ],
        en: [
          'Parton-level generation, showering, and fast detector simulation for ggF, VBF, WH, and ZH',
          'Kinematic discrimination via m_jj, Δη_jj, Higgs p_T, W transverse mass, and Z dilepton mass',
          'Blind classification of four unknown ATLAS Open Data samples',
          'Four-lepton invariant mass peak reconstruction around 125 GeV'
        ]
      },
      figures: [
        {
          file: 'higgs_prod_1.png',
          shortIt: 'Firma VBF (m_jj vs dati)',
          shortEn: 'VBF signature (m_jj)',
          captionIt: 'Confronto della massa invariante di-jet (m_jj) tra il campione blind H4l_A e la simulazione Vector Boson Fusion (VBF).',
          captionEn: 'Comparison of di-jet invariant mass (m_jj) between blind sample H4l_A and Vector Boson Fusion (VBF) simulation.'
        },
        {
          file: 'higgs_prod_2.png',
          shortIt: 'Firma ggF (p_T Higgs)',
          shortEn: 'ggF signature (Higgs p_T)',
          captionIt: 'Distribuzione dell\'impulso trasverso del Bosone di Higgs (p_T) per il campione H4l_B confrontata con il canale Gluon-Gluon Fusion (ggF).',
          captionEn: 'Higgs boson transverse momentum distribution for sample H4l_B compared with Gluon-Gluon Fusion (ggF) simulation.'
        },
        {
          file: 'higgs_prod_3.jpg',
          shortIt: 'Massa invariante 4ℓ',
          shortEn: '4-lepton invariant mass',
          captionIt: 'Ricostruzione della massa invariante a 4 leptoni m_4ℓ sul campione H4l_A con picco centrato sulla massa del Bosone di Higgs.',
          captionEn: 'Four-lepton invariant mass m_4ℓ reconstruction on sample H4l_A centered on the Higgs boson mass peak.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          localPdf: 'assets/docs/HIGGS.pdf',
          title: 'Higgs Production Mechanisms — Slides'
        }
      ]
    },
    {
      id: 'juno-cosmic-muons-analysis',
      repoName: 'juno-cosmic-muons-analysis',
      featured: true,
      codeTag: 'HEP · JUNO THESIS',
      categories: ['hep', 'cpp', 'docs'],
      language: 'C++',
      githubUrl: 'https://github.com/NicoFava/juno-cosmic-muons-analysis',
      title: {
        it: 'JUNO — Analisi Muoni Cosmici (Tesi)',
        en: 'JUNO — Cosmic Muon Analysis (Thesis)'
      },
      summary: {
        it: 'Pipeline C++/ROOT sviluppata per la tesi triennale: algoritmo indipendente per selezionare e caratterizzare i muoni cosmici sui primi dati grezzi del rivelatore JUNO durante la fase di riempimento.',
        en: 'C++/ROOT pipeline built for my Bachelor\'s thesis: an independent algorithm to identify and characterize cosmic muons from the first raw filling-phase data of the JUNO detector.'
      },
      techStack: ['C++', 'CERN ROOT', 'Bash', 'Linux'],
      highlights: {
        it: [
          'Pipeline end-to-end dai file grezzi alle distribuzioni fisiche (carica in p.e., tasso, angoli)',
          'Benchmarking del metodo indipendente rispetto agli algoritmi ufficiali JUNO',
          'Confronto dei tassi misurati con le simulazioni Monte Carlo',
          'Contributo alle strategie di veto del fondo cosmogenico del rivelatore'
        ],
        en: [
          'End-to-end pipeline from raw files to physical distributions (charge in p.e., rate, angles)',
          'Independent selection benchmarked against official JUNO collaboration algorithms',
          'Comparison of measured muon rates against Monte Carlo expectations',
          'Contribution to cosmogenic background veto strategies'
        ]
      },
      figures: [
        {
          file: 'juno_cover.jpg',
          shortIt: 'Presentazione di laurea JUNO',
          shortEn: 'JUNO thesis defense cover',
          captionIt: 'Copertina della presentazione di laurea triennale: "Muoni cosmici in JUNO: analisi dei dati della fase di riempimento del rivelatore" (UniMi).',
          captionEn: 'Bachelor\'s thesis defense cover: "Cosmic Muons in JUNO: Data Analysis of the Detector Filling Phase" (University of Milan).'
        },
        {
          file: 'juno_charge_div.png',
          shortIt: 'Istogramma carica per molteplicità',
          shortEn: 'Charge histogram by multiplicity',
          captionIt: 'Distribuzione logaritmica della carica totale raccolta (in p.e.) nel RUN 4049 separata per numero di tracce di muoni ricostruite (singoli, 2, 3, 4, 5, >5 tracce).',
          captionEn: 'Log-scale total collected charge distribution (p.e.) in RUN 4049 split by reconstructed muon track multiplicity.'
        },
        {
          file: 'juno_charge_cd.jpg',
          shortIt: 'Istogramma carica Central Detector',
          shortEn: 'Central Detector charge spectrum',
          captionIt: 'Spettro di carica totale (PeSum) registrato nel Central Detector di JUNO durante il RUN 4049, con netta separazione tra fondo a bassa carica e picco muonico.',
          captionEn: 'Total charge spectrum (PeSum) recorded in the JUNO Central Detector during RUN 4049 separating low-charge background from the muon peak.'
        },
        {
          file: 'juno_1.png',
          shortIt: 'Tasso muoni vs Run (CD)',
          shortEn: 'Muon rate vs Run (CD)',
          captionIt: 'Andamento del tasso di muoni cosmici per run nel Central Detector di JUNO dopo il taglio in energia.',
          captionEn: 'Cosmic muon rate across runs in the JUNO Central Detector after energy selection.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          localPdf: 'assets/docs/Presentazione._Nicolò_Favagrossa.pdf',
          title: 'JUNO — Presentazione Tesi'
        },
        {
          labelKey: 'projects.thesis',
          latexPdf: 'Tesi_Nicolò_Favagrossa/tesi.pdf',
          title: 'Tesi Triennale — Muoni Cosmici in JUNO'
        }
      ]
    },
    {
      id: 'landau-geant4',
      repoName: 'landau-geant4',
      featured: false,
      codeTag: 'GEANT4 · SILICON',
      categories: ['detectors', 'python', 'cpp'],
      language: 'Geant4 / C++',
      githubUrl: 'https://github.com/NicoFava/landau-geant4',
      title: {
        it: 'Simulazione Geant4 — Curva di Landau in Silicio',
        en: 'Geant4 Simulation — Landau Curve in Silicon'
      },
      summary: {
        it: 'Simulazione Monte Carlo completa in Geant4 della perdita di energia (curva di Landau) di elettroni da ⁹⁰Sr/⁹⁰Y in rivelatori sottili al silicio (1, 2 e 3 piani), con analisi e fit Langaus in Python.',
        en: 'Full Geant4 Monte Carlo simulation of energy loss (Landau distribution) from ⁹⁰Sr/⁹⁰Y electrons in thin silicon detectors (1, 2, and 3 planes), paired with Python Langaus fitting.'
      },
      techStack: ['Geant4', 'C++', 'Python', 'Docker', 'Langaus Fit'],
      highlights: {
        it: [
          'Geometria modulare in Geant4 per 1–3 piani al silicio da 200 µm e spettro beta ⁹⁰Sr/⁹⁰Y',
          'Ambiente riproducibile via Docker + macro dedicate per MIP e alta statistica',
          'Studio sistematico di MPV e larghezza della Landau in funzione dello spessore',
          'Validazione diretta rispetto alle misure sperimentali su silicio (landau-distribution-sr90)'
        ],
        en: [
          'Modular Geant4 geometry for 1–3 silicon planes (200 µm) with ⁹⁰Sr/⁹⁰Y beta spectrum',
          'Reproducible Docker environment with dedicated MIP and high-statistics macros',
          'Systematic study of MPV and Landau width scaling with silicon thickness',
          'Direct validation against laboratory silicon measurements (landau-distribution-sr90)'
        ]
      },
      figures: [
        {
          file: 'landau_g4_1.jpg',
          shortIt: 'Landau su 1, 2 e 3 piani Si',
          shortEn: 'Landau on 1, 2 & 3 Si planes',
          captionIt: 'Distribuzioni di energia depositata simulate in Geant4 al variare dello spessore attivo (1, 2 e 3 piani di silicio) con fit Langaus sovrapposti.',
          captionEn: 'Geant4 simulated energy deposition distributions across 1, 2, and 3 silicon planes with overlaid Langaus fits.'
        },
        {
          file: 'landau_g4_2.jpg',
          shortIt: 'Confronto ideale vs 3 piani',
          shortEn: 'Ideal vs 3-plane comparison',
          captionIt: 'Confronto tra deposizione energetica ideale e geometria realistica a 3 piani con effetti di scattering multiplo e perdita di energia.',
          captionEn: 'Comparison between ideal energy loss and realistic 3-plane geometry including multiple scattering effects.'
        }
      ],
      docs: []
    },
    {
      id: 'landau-distribution-sr90',
      repoName: 'landau-distribution-sr90',
      featured: false,
      codeTag: 'SILICON LAB · PYTHON',
      categories: ['detectors', 'python'],
      language: 'Python',
      githubUrl: 'https://github.com/NicoFava/landau-distribution-sr90',
      title: {
        it: 'Spettro ⁹⁰Sr/⁹⁰Y su Rivelatore al Silicio (ORTEC)',
        en: '⁹⁰Sr/⁹⁰Y Spectrum on 200 µm Silicon Detector'
      },
      summary: {
        it: 'Pipeline Python per il parsing diretto di file binari ORTEC .Chn, sottrazione statistica del fondo e fit Landau / Langaus (convenzione CERN ROOT) su dati sperimentali acquisiti con rivelatore al silicio da 200 µm.',
        en: 'Python analysis pipeline for parsing binary ORTEC .Chn MCA files, background subtraction, and Landau / Langaus fitting (CERN ROOT convention) on 200 µm silicon detector data.'
      },
      techStack: ['Python', 'SciPy', 'NumPy', 'ORTEC .Chn', 'Langaus'],
      highlights: {
        it: [
          'Parser binario completo per file MCA ORTEC (.Chn) con gestione live/real time',
          'Confronto quantitativo tra modello Landau puro e convoluzione Landau-Gauss (Langaus)',
          'Esportazione automatica di tabelle LaTeX e summary dei parametri di fit',
          'Suite di test unitari automatizzati per la riproducibilità della pipeline'
        ],
        en: [
          'Binary parser for ORTEC MCA (.Chn) spectra with live-time and real-time handling',
          'Quantitative comparison between pure Landau and Landau-Gaussian convolution (Langaus)',
          'Automated LaTeX table export and fit parameter reporting',
          'Unit test suite ensuring pipeline reproducibility'
        ]
      },
      figures: [
        {
          file: 'landau_sr90_1.jpg',
          shortIt: 'Confronto fit Landau vs Langaus',
          shortEn: 'Landau vs Langaus fit',
          captionIt: 'Spettro sperimentale ⁹⁰Sr/⁹⁰Y acquisito su rivelatore al silicio da 200 µm con confronto tra i modelli di fit Landau e Langaus (convenzione ROOT) e residui.',
          captionEn: 'Experimental ⁹⁰Sr/⁹⁰Y spectrum on a 200 µm silicon detector comparing Landau and Langaus fit models (ROOT convention) with residuals.'
        }
      ],
      docs: []
    },
    {
      id: 'emcalo-geant4',
      repoName: null,
      featured: false,
      codeTag: 'GEANT4 · CALORIMETRY',
      categories: ['detectors', 'cpp', 'docs'],
      language: 'Geant4 / C++',
      githubUrl: 'https://github.com/NicoFava/Latex/tree/main/EMCalo',
      title: {
        it: 'Calorimetri Elettromagnetici: PbWO₄ vs LAr/Pb',
        en: 'Electromagnetic Calorimeters: PbWO₄ vs LAr/Pb'
      },
      summary: {
        it: 'Studio comparativo in Geant4 e ROOT tra calorimetri omogenei (PbWO₄) e a campionamento (LAr/Pb): contenimento longitudinale e radiale (raggio di Molière), effetti del materiale passivo e fluttuazioni di campionamento.',
        en: 'Comparative Geant4 and ROOT study of homogeneous (PbWO₄) vs sampling (LAr/Pb) electromagnetic calorimeters: longitudinal/radial containment, dead material effects, and sampling fluctuations.'
      },
      techStack: ['Geant4', 'CERN ROOT', 'LaTeX Beamer'],
      highlights: {
        it: [
          'Parametrizzazione della risoluzione energetica σ(E)/E = a/√E ⊕ b/E ⊕ c',
          'Analisi del leakage longitudinale ad alta energia e risoluzione dell\'anomalia di contenimento',
          'Valutazione del contenimento radiale rispetto al raggio di Molière R_M',
          'Impatto dello spessore degli strati passivi e della frequenza di campionamento'
        ],
        en: [
          'Energy resolution parameterization σ(E)/E = a/√E ⊕ b/E ⊕ c',
          'High-energy longitudinal leakage analysis and containment anomaly resolution',
          'Radial shower containment evaluation relative to the Molière radius R_M',
          'Impact of passive dead material and sampling frequency on resolution'
        ]
      },
      figures: [
        {
          file: 'emcalo_1.jpg',
          shortIt: 'Risposta energetica PbWO₄',
          shortEn: 'PbWO₄ energy response',
          captionIt: 'Analisi della risposta energetica e linearità del calorimetro omogeneo PbWO₄ simulato in Geant4 su un ampio intervallo di energie incidenti.',
          captionEn: 'Energy response and linearity analysis of the Geant4-simulated PbWO₄ homogeneous calorimeter.'
        },
        {
          file: 'emcalo_2.jpg',
          shortIt: 'Curve di risoluzione σ(E)/E',
          shortEn: 'Resolution curves σ(E)/E',
          captionIt: 'Confronto della risoluzione energetica relativa tra configurazioni omogenee e a campionamento con fit dei termini stocastico e costante.',
          captionEn: 'Relative energy resolution comparison between homogeneous and sampling configurations with stochastic/constant term fits.'
        },
        {
          file: 'emcalo_3.jpg',
          shortIt: 'Contenimento radiale (R_M)',
          shortEn: 'Radial containment (R_M)',
          captionIt: 'Profilo di contenimento radiale dello sciame elettromagnetico espresso in unità del raggio di Molière.',
          captionEn: 'Radial electromagnetic shower containment profile plotted in Molière radius units.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          latexPdf: 'EMCalo/beamer_statale.pdf',
          title: 'EM Calorimeters (PbWO₄ vs LAr/Pb) — Slides'
        }
      ]
    },
    {
      id: 'sitracker-geant4',
      repoName: null,
      featured: false,
      codeTag: 'GEANT4 · TRACKING',
      categories: ['detectors', 'cpp', 'docs'],
      language: 'Geant4 / C++',
      githubUrl: 'https://github.com/NicoFava/Latex/tree/main/SiTracker',
      title: {
        it: 'Simulazione Tracciatore al Silicio in Geant4',
        en: 'Silicon Tracker Simulation in Geant4'
      },
      summary: {
        it: 'Simulazione e analisi delle prestazioni di un tracciatore al silicio in Geant4: decomposizione della risoluzione in impulso (spaziale vs multiple scattering), parametro d\'impatto d₀, vertici secondari e massa invariante.',
        en: 'Geant4 simulation and performance study of a silicon tracker: momentum resolution breakdown (hit resolution vs multiple scattering), impact parameter d₀, secondary vertex, and invariant mass reconstruction.'
      },
      techStack: ['Geant4', 'CERN ROOT', 'LaTeX Beamer'],
      highlights: {
        it: [
          'Decomposizione dei contributi alla risoluzione in impulso σ(p)/p tra 0.5 e 100 GeV',
          'Studio dell\'angolo di multiple scattering θ_MS e del parametro d\'impatto trasverso d₀',
          'Analisi della produzione di elettroni delta e del material budget dei layer al silicio',
          'Propagazione analitica degli errori sulla risoluzione di vertice e massa invariante (J/ψ → μ⁺μ⁻)'
        ],
        en: [
          'Breakdown of momentum resolution σ(p)/p contributions from 0.5 to 100 GeV',
          'Study of multiple scattering angle θ_MS and transverse impact parameter d₀',
          'Delta-ray production and silicon layer material budget effects',
          'Analytical error propagation for secondary vertex and invariant mass resolution (J/ψ → μ⁺μ⁻)'
        ]
      },
      figures: [
        {
          file: 'sitracker_1.png',
          shortIt: 'Decomposizione risoluzione σ(p)/p',
          shortEn: 'σ(p)/p resolution breakdown',
          captionIt: 'Decomposizione della risoluzione relativa in impulso nei contributi di multiple scattering (bassi impulsi) e risoluzione spaziale dei sensori (alti impulsi).',
          captionEn: 'Breakdown of relative momentum resolution into multiple scattering (low p) and spatial hit resolution (high p) regimes.'
        },
        {
          file: 'sitracker_2.png',
          shortIt: 'Risoluzione parametro d₀ vs p',
          shortEn: 'Impact parameter σ(d₀) vs p',
          captionIt: 'Andamento della risoluzione sul parametro d\'impatto trasverso σ(d₀) in funzione dell\'impulso della particella carica.',
          captionEn: 'Transverse impact parameter resolution σ(d₀) as a function of charged track momentum.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          latexPdf: 'SiTracker/beamer_statale.pdf',
          title: 'Silicon Tracker Simulation (Geant4) — Slides'
        }
      ]
    },
    {
      id: 'auger-anisotropy-scan',
      repoName: 'auger-anisotropy-scan',
      featured: false,
      codeTag: 'ASTROPARTICLES · UHECR',
      categories: ['hep', 'python'],
      language: 'Python',
      githubUrl: 'https://github.com/NicoFava/auger-anisotropy-scan',
      title: {
        it: 'Scansione di Anisotropia UHECR — Pierre Auger',
        en: 'UHECR Anisotropy Scan — Pierre Auger'
      },
      summary: {
        it: 'Suite Python per l\'analisi statistica di clustering dei raggi cosmici di altissima energia (UHECR) attorno a sorgenti extragalattiche come Centaurus A (NGC 5128), con mappe celesti isotrope simulate via Monte Carlo e penalizzazione dei trial.',
        en: 'Python suite for ultra-high-energy cosmic ray (UHECR) clustering analysis around extragalactic sources like Centaurus A (NGC 5128), featuring isotropic Monte Carlo sky generation and trial-factor penalization.'
      },
      techStack: ['Python', 'NumPy', 'Matplotlib', 'Monte Carlo'],
      highlights: {
        it: [
          'Scansione 2D in soglia energetica e raggio angolare attorno a Centaurus A (NGC 5128)',
          'Generazione di cieli isotropi Monte Carlo pesati sull\'esposizione geometrica del rivelatore',
          'Calcolo del p-value locale e penalizzazione statistica globale per scan multipli',
          'Mappe energetiche celesti degli eventi UHECR'
        ],
        en: [
          '2D scan over energy threshold and angular window around Centaurus A (NGC 5128)',
          'Isotropic Monte Carlo sky generation weighted by detector geometric exposure',
          'Local p-value computation and global statistical penalization for multiple trials',
          'Celestial energy heatmaps of UHECR arrival directions'
        ]
      },
      figures: [
        {
          file: 'auger_1.jpg',
          shortIt: 'Scan 2D su Centaurus A',
          shortEn: '2D scan on Centaurus A',
          captionIt: 'Scansione bidimensionale (raggio angolare vs soglia energetica) del p-value locale attorno alla radiogalassia Centaurus A (NGC 5128).',
          captionEn: '2D scan (angular radius vs energy threshold) of local p-value around radio galaxy Centaurus A (NGC 5128).'
        },
        {
          file: 'auger_2.jpg',
          shortIt: 'Heatmap celeste UHECR',
          shortEn: 'UHECR sky heatmap',
          captionIt: 'Mappa celeste della distribuzione energetica dei raggi cosmici ad altissima energia analizzati.',
          captionEn: 'Celestial energy heatmap of analyzed ultra-high-energy cosmic ray events.'
        }
      ],
      docs: []
    },
    {
      id: 'atlas-hzz4l-analysis',
      repoName: 'atlas-hzz4l-analysis',
      featured: false,
      codeTag: 'HEP · ATLAS OPEN DATA',
      categories: ['hep', 'python', 'cpp'],
      language: 'Python',
      githubUrl: 'https://github.com/NicoFava/atlas-hzz4l-analysis',
      title: {
        it: 'Ricostruzione H → ZZ* → 4ℓ (ATLAS 13 TeV)',
        en: 'H → ZZ* → 4ℓ Reconstruction (ATLAS 13 TeV)'
      },
      summary: {
        it: 'Analisi in PyROOT sul canale di scoperta del Bosone di Higgs utilizzando 10 fb⁻¹ di ATLAS Open Data a √s = 13 TeV: pipeline batch, selezione cinematica (cutflow) e grafici finali con pannello dei rapporti (ratio pad).',
        en: 'PyROOT analysis of the Higgs boson discovery channel using 10 fb⁻¹ of 13 TeV ATLAS Open Data, featuring batch pipelines, optimized kinematic cutflows, and publication-style plots with ratio pads.'
      },
      techStack: ['Python', 'PyROOT', 'CERN ROOT'],
      highlights: {
        it: [
          'Ricostruzione delle coppie Z₁ (on-shell) e Z₂* (off-shell) nei canali 4e, 4μ e 2e2μ',
          'Pipeline batch automatizzata per dati reali e fondi Monte Carlo (ZZ*, Z+jets, tt̄)',
          'Validazione completa del cutflow cinematico e stima dei fondi',
          'Grafico finale del picco di massa a 125 GeV con ratio pad e incertezze statistiche'
        ],
        en: [
          'On-shell Z₁ and off-shell Z₂* pair reconstruction across 4e, 4μ, and 2e2μ channels',
          'Automated batch pipeline over real data and MC backgrounds (ZZ*, Z+jets, tt̄)',
          'Full kinematic cutflow validation and background normalization',
          'Final 125 GeV Higgs peak plot with ratio pad and statistical error bands'
        ]
      },
      figures: [
        {
          file: 'atlas_hzz4l_1.png',
          shortIt: 'Picco Higgs H → ZZ* → 4ℓ',
          shortEn: 'Higgs H → ZZ* → 4ℓ peak',
          captionIt: 'Distribuzione della massa invariante a 4 leptoni su 10 fb⁻¹ di ATLAS Open Data a 13 TeV: evidenza del segnale del Bosone di Higgs a 125 GeV sopra il fondo ZZ*.',
          captionEn: 'Four-lepton invariant mass distribution on 10 fb⁻¹ of 13 TeV ATLAS Open Data showing the 125 GeV Higgs signal over ZZ* background.'
        }
      ],
      docs: []
    },
    {
      id: 'atlas-wzjj-vbs',
      repoName: null,
      featured: false,
      codeTag: 'HEP · VBS & EFT',
      categories: ['hep', 'docs'],
      language: 'LaTeX / Beamer',
      githubUrl: 'https://github.com/NicoFava/Latex/tree/main/Esame_FMS',
      title: {
        it: 'ATLAS VBS: Produzione Elettrodebole W±Z + 2 Jet',
        en: 'ATLAS VBS: Electroweak W±Z + 2 Jets Production'
      },
      summary: {
        it: 'Analisi critica, presentazione Beamer e monografia dettagliata sulla misura ATLAS della produzione elettrodebole W±Zjj a 13 TeV (140 fb⁻¹): fit simultaneo di massima verosimiglianza, BDT e vincoli al 95% CL su operatori EFT (aQGC).',
        en: 'Critical review, Beamer presentation, and detailed write-up on the ATLAS measurement of electroweak W±Zjj production at 13 TeV (140 fb⁻¹): simultaneous likelihood fit, BDT, and 95% CL limits on dimension-8 EFT operators (aQGC).'
      },
      techStack: ['ATLAS VBS', 'Likelihood Fit', 'EFT / aQGC', 'LaTeX'],
      highlights: {
        it: [
          'Separazione del segnale puramente elettrodebole (O(α⁶)) dal fondo W±Zjj-QCD tramite BDT',
          'Analisi del fit simultaneo binned Negative Log-Likelihood su SR e regioni di controllo',
          'Discussione delle incertezze sistematiche sperimentali (JES/JER, fake leptons) e teoriche',
          'Approfondimento dedicato al formalismo frequentista del 95% CL e ai limiti EFT di dimensione 8'
        ],
        en: [
          'Separation of purely electroweak signal (O(α⁶)) from QCD W±Zjj background using BDTs',
          'Breakdown of the simultaneous binned Negative Log-Likelihood fit across SRs and CRs',
          'Discussion of experimental (JES/JER, fake leptons) and theoretical modeling systematics',
          'Dedicated deep dive on frequentist 95% CL limits and dimension-8 aQGC EFT operators'
        ]
      },
      figures: [
        {
          file: 'atlas_vbs_2dfit.png',
          shortIt: '2D Fit post-fit (m_T^WZ × BDT)',
          shortEn: '2D Post-fit (m_T^WZ × BDT)',
          captionIt: 'Distribuzione post-fit del fit bidimensionale (4 bin BDT × 5 bin di massa trasversa m_T^WZ) utilizzata per estrarre i limiti al 95% CL sugli operatori EFT aQGC.',
          captionEn: 'Post-fit distribution of the 2D fit (4 BDT bins × 5 transverse mass m_T^WZ bins) used to set 95% CL limits on aQGC EFT operators.'
        },
        {
          file: 'atlas_vbs_postfit.png',
          shortIt: 'Distribuzione post-fit SR (N_jets = 2)',
          shortEn: 'Post-fit SR distribution (N_jets = 2)',
          captionIt: 'Distribuzione post-fit dello score BDT nella Signal Region con N_jets = 2: confronto Dati / MC con bande di incertezza totale e ratio pad.',
          captionEn: 'Post-fit BDT score distribution in the N_jets = 2 Signal Region showing Data / MC agreement with total uncertainty bands.'
        },
        {
          file: 'atlas_vbs_2dcontour.png',
          shortIt: 'Contour 2D EFT (f_T0 vs f_T1)',
          shortEn: '2D EFT Contour (f_T0 vs f_T1)',
          captionIt: 'Regione di confidenza bidimensionale al 95% CL sui coefficienti di Wilson f_T0/Λ⁴ e f_T1/Λ⁴ degli operatori di dimensione 8.',
          captionEn: 'Observed and expected 95% CL 2D confidence contour on dimension-8 EFT Wilson coefficients f_T0/Λ⁴ vs f_T1/Λ⁴.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.slides',
          latexPdf: 'Esame_FMS/beamer_statale.pdf',
          title: 'ATLAS W±Zjj Electroweak Production — Slides'
        },
        {
          labelKey: 'projects.report',
          latexPdf: 'Riassunto/main.pdf',
          title: 'Monografia ATLAS W±Zjj & Limiti 95% CL'
        }
      ]
    },
    {
      id: 'MC-Nuclear-Scattering',
      repoName: 'MC-Nuclear-Scattering',
      featured: false,
      codeTag: 'MONTE CARLO · C++',
      categories: ['detectors', 'cpp', 'docs'],
      language: 'C++',
      githubUrl: 'https://github.com/NicoFava/MC-Nuclear-Scattering',
      title: {
        it: 'Simulazione Monte Carlo — Scattering Compton',
        en: 'Monte Carlo Simulation — Compton Scattering'
      },
      summary: {
        it: 'Simulazione Monte Carlo in C++/ROOT per propagare gli errori geometrici e statistici sulla misura sperimentale della sezione d\'urto differenziale dello scattering Compton a 45° e isolare il peso di ogni singolo contributo.',
        en: 'C++/ROOT Monte Carlo simulation for propagating geometric and statistical uncertainties on the 45° Compton differential cross-section measurement and isolating each individual error contribution.'
      },
      techStack: ['C++', 'CERN ROOT', 'Monte Carlo'],
      highlights: {
        it: [
          'Generazione di 100.000 pseudo-esperimenti per isolare i contributi σ_ΔΩ, σ_x, σ_Ni e σ_Ns',
          'Identificazione dell\'incertezza sull\'angolo solido ΔΩ come contributo dominante sull\'errore totale',
          'Validazione numerica della propagazione analitica nella relazione di laboratorio nucleare'
        ],
        en: [
          '100,000 pseudo-experiments isolating individual σ_ΔΩ, σ_x, σ_Ni, and σ_Ns contributions',
          'Identification of solid-angle uncertainty ΔΩ as the dominant source of total error',
          'Numerical validation backing the analytical error propagation in the nuclear lab report'
        ]
      },
      figures: [
        {
          file: 'mc_compton_2.jpg',
          shortIt: 'Sezione d\'urto dσ/dΩ: contributi singoli',
          shortEn: 'dσ/dΩ: individual error contributions',
          captionIt: 'Canvas a 4 pannelli della sezione d\'urto differenziale a 45° attivando singolarmente le incertezze σ_ΔΩ, σ_x, σ_Ni e σ_Ns (100.000 estrazioni Monte Carlo ciascuna).',
          captionEn: '4-panel canvas of the 45° differential cross-section activating σ_ΔΩ, σ_x, σ_Ni, and σ_Ns individually (100,000 MC trials each).'
        },
        {
          file: 'mc_compton_1.png',
          shortIt: 'Distribuzione completa dσ/dΩ (45°)',
          shortEn: 'Full dσ/dΩ distribution (45°)',
          captionIt: 'Distribuzione Monte Carlo complessiva di dσ/dΩ a 45° con tutte le sorgenti di incertezza attive simultaneamente.',
          captionEn: 'Combined Monte Carlo distribution of dσ/dΩ at 45° with all uncertainty sources active simultaneously.'
        }
      ],
      docs: [
        {
          labelKey: 'projects.labReport',
          latexPdf: 'Relazioni/effetto-compton/main.pdf',
          title: 'Relazione Laboratorio — Effetto Compton'
        }
      ]
    }
  ];

  const isProjectsPage = document.getElementById('projects-page-container') !== null;
  const container = document.getElementById(isProjectsPage ? 'projects-page-container' : 'projects-container');
  const filterContainer = document.getElementById('projects-filters');
  if (!container) return;

  const basePath = isProjectsPage ? '../' : '';
  let githubMap = {};
  let currentFilter = 'all';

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

  function matchesFilter(proj, filter) {
    if (filter === 'all') return true;
    return proj.categories.includes(filter);
  }

  function renderFilters() {
    if (!filterContainer || !isProjectsPage) return;
    const defs = [
      { id: 'all', label: t('projects.filter.all', 'Tutti') },
      { id: 'hep', label: t('projects.filter.hep', 'HEP & Astroparticelle') },
      { id: 'detectors', label: t('projects.filter.detectors', 'Geant4 & Rivelatori') },
      { id: 'python', label: t('projects.filter.python', 'Python') },
      { id: 'cpp', label: t('projects.filter.cpp', 'C++ / ROOT') },
      { id: 'docs', label: t('projects.filter.docs', 'Con PDF / Slide') }
    ];

    filterContainer.innerHTML = defs.map(f => {
      const count = PROJECTS.filter(p => matchesFilter(p, f.id)).length;
      return `
        <button type="button" class="filter-pill${currentFilter === f.id ? ' active' : ''}" data-filter="${f.id}" aria-pressed="${currentFilter === f.id}">
          <span>${f.label}</span>
          <span class="filter-count">[${count}]</span>
        </button>
      `;
    }).join('');
  }

  function buildDocButtons(proj, compact) {
    const btns = [];

    (proj.docs || []).forEach(doc => {
      const label = t(doc.labelKey, 'PDF');
      if (doc.localPdf) {
        btns.push(`
          <button type="button" class="btn-doc" data-pdf-url="${basePath}${doc.localPdf}" data-pdf-title="${doc.title}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span>${label}</span>
          </button>
        `);
      } else if (doc.latexPdf) {
        btns.push(`
          <button type="button" class="btn-doc${btns.length > 0 ? ' btn-doc-warm' : ''}" data-latex-pdf="${doc.latexPdf}" data-pdf-title="${doc.title}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span>${label}</span>
          </button>
        `);
      }
    });

    if (proj.githubUrl) {
      const isTex = !proj.repoName;
      const codeLabel = isTex ? t('projects.texSource', 'Sorgente .tex ↗') : t('projects.code', 'GitHub ↗');
      btns.push(`
        <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-secondary">
          ${codeLabel}
        </a>
      `);
    }

    if (compact) return btns.slice(0, 2).join('');
    return btns.join('');
  }

  function buildFigurePlate(proj) {
    if (!proj.figures || !proj.figures.length) return '';
    const lang = getLang();
    const fig = proj.figures[0];
    const src = `${basePath}assets/img/previews/projects/${fig.file}`;
    const shortCap = lang === 'en' ? fig.shortEn : fig.shortIt;
    const countText = proj.figures.length > 1
      ? `${proj.figures.length} ${t('projects.plotsLabel', 'plot')}`
      : t('projects.zoomPlot', 'Ingrandisci');

    return `
      <button type="button" class="project-figure-btn" data-open-gallery="${proj.id}" aria-label="${shortCap} — ${t('projects.zoomPlot', 'Ingrandisci plot')}">
        <div class="project-figure-stage">
          <img src="${src}" alt="${shortCap}" loading="lazy" decoding="async">
        </div>
        <div class="project-figure-bar">
          <span><strong>FIG.</strong> ${shortCap}</span>
          <span class="project-figure-count">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            ${countText}
          </span>
        </div>
      </button>
    `;
  }

  function createCard(proj, expanded, immediateVisible) {
    const lang = getLang();
    const title = proj.title[lang] || proj.title.it;
    const summary = proj.summary[lang] || proj.summary.it;
    const langColor = LANG_COLORS[proj.language] || '#9ca3af';
    const gh = proj.repoName ? githubMap[proj.repoName] : null;
    const stars = gh ? gh.stargazers_count : 0;

    const stackItems = expanded ? proj.techStack : proj.techStack.slice(0, 4);
    const stackHTML = `
      <div class="project-tech-stack">
        ${stackItems.map(s => `<span class="project-tech-tag">${s}</span>`).join('')}
      </div>
    `;

    let highlightsHTML = '';
    if (expanded && proj.highlights) {
      const items = proj.highlights[lang] || proj.highlights.it;
      highlightsHTML = `
        <div class="project-highlights">
          <h4>${t('projects.highlightsTitle', 'Punti chiave')}</h4>
          <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
      `;
    }

    const card = document.createElement('article');
    card.className = (expanded ? 'project-card-expanded' : 'project-card') + ' reveal' + (immediateVisible ? ' visible' : '');
    card.innerHTML = `
      ${buildFigurePlate(proj)}
      <div class="project-body">
        <div class="project-header">
          <span class="project-code-tag">${proj.codeTag}</span>
          <div class="project-links">
            <span class="project-lang" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);">
              <span class="project-lang-dot" style="background:${langColor}"></span>
              ${proj.language}${stars > 0 ? ` · ★ ${stars}` : ''}
            </span>
          </div>
        </div>
        <h3 class="project-title">
          <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer">${title}</a>
        </h3>
        <p class="project-context">${summary}</p>
        ${stackHTML}
        ${highlightsHTML}
        <div class="project-actions">
          ${buildDocButtons(proj, !expanded)}
        </div>
      </div>
    `;
    return card;
  }

  function renderProjects(immediateVisible) {
    renderFilters();
    container.innerHTML = '';

    const list = isProjectsPage
      ? PROJECTS.filter(p => matchesFilter(p, currentFilter))
      : PROJECTS.filter(p => p.featured).slice(0, 3);

    list.forEach(p => {
      container.appendChild(createCard(p, isProjectsPage, immediateVisible));
    });

    if (!immediateVisible) {
      requestAnimationFrame(() => {
        container.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      });
    }
  }

  container.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-open-gallery]');
    if (!btn || !window.SiteViewer) return;
    const id = btn.getAttribute('data-open-gallery');
    const proj = PROJECTS.find(p => p.id === id);
    if (!proj || !proj.figures) return;

    const lang = getLang();
    window.SiteViewer.openFigures({
      title: proj.title[lang] || proj.title.it,
      figures: proj.figures.map(f => ({
        src: `${basePath}assets/img/previews/projects/${f.file}`,
        captionIt: f.captionIt,
        captionEn: f.captionEn
      })),
      index: 0,
      triggerEl: btn
    });
  });

  if (filterContainer) {
    filterContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      const next = btn.getAttribute('data-filter');
      if (next && next !== currentFilter) {
        currentFilter = next;
        renderProjects(true);
      }
    });
  }

  async function hydrateGithubStars() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
          parsed.repos.forEach(r => { githubMap[r.name] = r; });
          renderProjects(true);
          return;
        }
      }
      const res = await fetch('https://api.github.com/users/NicoFava/repos?per_page=40');
      if (!res.ok) return;
      const repos = await res.json();
      repos.forEach(r => { githubMap[r.name] = r; });
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos }));
      renderProjects(true);
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderProjects(false);
    hydrateGithubStars();
  });

  window.addEventListener('langchange', function () {
    renderProjects(true);
  });
})();
