/* ===================================================================
   I18N.JS — Bilingual Internationalization (IT / EN) — v4
   Polished, natural Italian copy + consistent technical English.
   Zero UI emojis.
   =================================================================== */

(function () {
  'use strict';

  const pageMeta = {
    home: {
      title: {
        it: 'Nicolò Favagrossa — Fisica delle Particelle & R&D',
        en: 'Nicolò Favagrossa — Particle Physics & R&D'
      },
      description: {
        it: 'Laureando magistrale in Fisica delle Particelle e Astroparticelle all\'Università degli Studi di Milano. Analisi dati JUNO/ATLAS, simulazioni Geant4, R&D e materiale didattico.',
        en: 'Master\'s student in Particle and Astroparticle Physics at the University of Milan. JUNO/ATLAS data analysis, Geant4 simulations, R&D, and teaching notes.'
      }
    },
    projects: {
      title: {
        it: 'Progetti — Nicolò Favagrossa',
        en: 'Projects — Nicolò Favagrossa'
      },
      description: {
        it: 'Catalogo dei progetti scientifici di Nicolò Favagrossa: JUNO, rivelatori al silicio e Geant4, ATLAS, IceCube, Pierre Auger e simulazioni Monte Carlo con plot e presentazioni.',
        en: 'Scientific project portfolio of Nicolò Favagrossa: JUNO, silicon detectors & Geant4, ATLAS, IceCube, Pierre Auger, and Monte Carlo simulations with plots and slides.'
      }
    },
    teaching: {
      title: {
        it: 'Teaching & Appunti — Nicolò Favagrossa',
        en: 'Teaching & Notes — Nicolò Favagrossa'
      },
      description: {
        it: 'Appunti universitari in LaTeX e manoscritti digitali, oltre 660 pagine di temi d\'esame svolti di Fisica, 10 relazioni di laboratorio e lezioni private di Matematica e Fisica.',
        en: 'University physics and math lecture notes (LaTeX and digital handwritten), 660+ pages of solved exams, 10 laboratory reports, and private tutoring.'
      }
    },
    blog: {
      title: {
        it: 'Note & Articoli — Nicolò Favagrossa',
        en: 'Notes & Articles — Nicolò Favagrossa'
      },
      description: {
        it: 'Approfondimenti su fisica dei rivelatori, analisi dati e sperimentazione in laboratorio.',
        en: 'Write-ups on detector physics, data analysis, and experimental lab work.'
      }
    },
    error404: {
      title: {
        it: '404 — Pagina non trovata | Nicolò Favagrossa',
        en: '404 — Page Not Found | Nicolò Favagrossa'
      },
      description: {
        it: 'La pagina richiesta non è stata trovata.',
        en: 'The requested page could not be found.'
      }
    }
  };

  const translations = {
    /* --- Accessibility & Navigation --- */
    'nav.skip': { it: 'Vai al contenuto principale', en: 'Skip to main content' },
    'nav.backToTop': { it: 'Torna su', en: 'Back to top' },
    'nav.themeToggle': { it: 'Cambia tema chiaro/scuro', en: 'Toggle light/dark theme' },
    'nav.about': { it: 'Chi sono', en: 'About' },
    'nav.experience': { it: 'Percorso', en: 'Journey' },
    'nav.skills': { it: 'Competenze', en: 'Skills' },
    'nav.projects': { it: 'Progetti', en: 'Projects' },
    'nav.teaching': { it: 'Teaching', en: 'Teaching' },
    'nav.contact': { it: 'Contatti', en: 'Contact' },

    /* --- Hero --- */
    'hero.meta': {
      it: 'Fisica delle Particelle · R&D · Milano',
      en: 'Particle Physics · R&D · Milan'
    },
    'hero.role': {
      it: 'Fisica Sperimentale &amp; R&amp;D',
      en: 'Experimental Physics &amp; R&amp;D'
    },
    'hero.tagline': {
      it: 'Laureando magistrale in Fisica delle Particelle e Astroparticelle all\'Università degli Studi di Milano. Lavoro tra analisi dati per rivelatori (JUNO, ATLAS), simulazioni Geant4 e laboratorio R&amp;D.',
      en: 'Master\'s student in Particle and Astroparticle Physics at the University of Milan. I work across detector data analysis (JUNO, ATLAS), Geant4 simulations, and hands-on R&amp;D laboratories.'
    },
    'hero.cta.projects': { it: 'Esplora i progetti', en: 'Explore projects' },
    'hero.cta.teaching': { it: 'Teaching & Appunti', en: 'Teaching & Notes' },
    'hero.cta.cv': { it: 'Curriculum Vitae', en: 'Curriculum Vitae' },
    'hero.detector.title': { it: 'EVENT DISPLAY · JUNO CD', en: 'EVENT DISPLAY · JUNO CD' },
    'hero.detector.live': { it: 'COSMIC μ⁻', en: 'COSMIC μ⁻' },
    'hero.detector.hint': { it: 'Clicca per simulare un muone', en: 'Click to trigger a muon' },
    'hero.detector.tel1': { it: 'ENERGIA μ', en: 'MUON E' },
    'hero.detector.tel2': { it: 'ZENIT', en: 'ZENITH' },
    'hero.detector.tel3': { it: 'SEGNALE PMT', en: 'PMT SIGNAL' },

    /* --- About --- */
    'about.kicker': { it: '01 // Profilo', en: '01 // Profile' },
    'about.title': { it: 'Chi sono', en: 'About Me' },
    'about.subtitle': {
      it: 'Ricerca sperimentale, calcolo scientifico e laboratorio',
      en: 'Experimental research, scientific computing, and lab work'
    },
    'about.p1': {
      it: 'Studio Fisica Magistrale (indirizzo <strong>Particelle Elementari e Astroparticelle</strong>) all\'Università degli Studi di Milano. Ho lavorato sui primi dati dei muoni cosmici dell\'esperimento <strong>JUNO</strong> e, in parallelo agli studi, ho maturato oltre due anni di esperienza in laboratorio come <strong>Tecnico R&amp;D Junior</strong> in una startup del settore energetico.',
      en: 'I am a Master\'s student in Physics (<strong>Elementary Particles and Astroparticles</strong>) at the University of Milan. I worked on early cosmic muon data from the <strong>JUNO</strong> experiment while gaining over two years of hands-on experience as a <strong>Junior R&amp;D Lab Technician</strong> at an energy-sector startup.'
    },
    'about.p2': {
      it: 'Mi trovo a mio agio tanto davanti al terminale quanto al banco sperimentale: mi piace passare dal modello teorico alla misura reale, sviluppando strumenti di analisi in <strong>C++, ROOT, Geant4 e Python</strong>. Fuori dal laboratorio amo nuotare, costruisco set Lego, gioco ai videogiochi, mi tengo aggiornato sulle ultime novità del mondo tech e ultimamente mi sono appassionato anche alla finanza personale.',
      en: 'I feel equally at home at the terminal and at the lab bench: I enjoy moving from theoretical models to real measurements, building analysis pipelines in <strong>C++, ROOT, Geant4, and Python</strong>. Outside the lab, I love swimming, building Lego sets, playing video games, keeping up with the latest tech news, and lately exploring personal finance.'
    },
    'about.photo.loc': { it: 'MILANO · UNIMI', en: 'MILAN · UNIMI' },
    'about.highlight1.kicker': { it: 'INDUSTRIA', en: 'INDUSTRY' },
    'about.highlight1.number': { it: '2+ anni', en: '2+ yrs' },
    'about.highlight1.label': { it: 'Laboratorio R&D · Kilometro Rosso', en: 'R&D Laboratory · Kilometro Rosso' },
    'about.highlight2.kicker': { it: 'RICERCA', en: 'RESEARCH' },
    'about.highlight2.number': { it: 'JUNO', en: 'JUNO' },
    'about.highlight2.label': { it: 'Tesi sui muoni cosmici (C++/ROOT)', en: 'Cosmic muon thesis (C++/ROOT)' },
    'about.highlight3.kicker': { it: 'FORMAZIONE', en: 'EDUCATION' },
    'about.highlight3.number': { it: 'UniMi', en: 'UniMi' },
    'about.highlight3.label': { it: 'Magistrale in Fisica (BSc 105/110)', en: 'MSc Physics (BSc 105/110)' },

    /* --- Experience & Education --- */
    'exp.kicker': { it: '02 // Percorso', en: '02 // Background' },
    'exp.title': { it: 'Esperienze e Formazione', en: 'Experience & Education' },
    'exp.subtitle': {
      it: 'Attività professionale in laboratorio R&D e percorso universitario',
      en: 'Professional R&D lab experience and academic track'
    },
    'exp.tab.experience': { it: 'Esperienze', en: 'Experience' },
    'exp.tab.education': { it: 'Istruzione', en: 'Education' },

    'exp.work1.date': { it: 'Gen 2025 — Mag 2026', en: 'Jan 2025 — May 2026' },
    'exp.work1.title': { it: 'Tecnico di Laboratorio R&D Junior', en: 'Junior R&D Lab Technician' },
    'exp.work1.org': { it: 'Prometheus S.p.A. — Kilometro Rosso, Bergamo', en: 'Prometheus S.p.A. — Kilometro Rosso, Bergamo' },
    'exp.work1.desc': {
      it: 'Progettazione ed esecuzione di campagne sperimentali a partire da modelli teorici. Sviluppo di strumenti di analisi dati e modelli numerici (Python, C++) per validare fenomeni fisici e calibrare sensori, con redazione di report scientifici a supporto del dialogo tecnico con partner accademici e investitori.',
      en: 'Design and execution of experimental campaigns grounded in theoretical models. Development of Python and C++ data analysis tools and numerical models to validate physical phenomena and calibrate sensors, plus scientific reporting for academic partners and investors.'
    },

    'exp.work2.date': { it: 'Nov 2023 — Gen 2025', en: 'Nov 2023 — Jan 2025' },
    'exp.work2.title': { it: 'Assistente Tecnico R&D Junior', en: 'Junior R&D Assistant Technician' },
    'exp.work2.org': { it: 'Prometheus S.p.A. — Kilometro Rosso, Bergamo', en: 'Prometheus S.p.A. — Kilometro Rosso, Bergamo' },
    'exp.work2.desc': {
      it: 'Supporto operativo alla transizione dai primi setup prototipali all\'infrastruttura R&D presso il Kilometro Rosso. Gestione quotidiana del laboratorio — preparazione di strumentazione di misura, campioni, soluzioni e materiali — e collaborazione con ingegneri nucleari senior nella configurazione di rivelatori e strumentazione nucleare.',
      en: 'Operational support for scaling from early-stage prototype setups to the R&D facility at Kilometro Rosso. Daily laboratory operations — measurement instrumentation, sample preparation, and logistics — working alongside Senior Nuclear Engineers to configure nuclear detectors and instrumentation.'
    },

    'exp.edu1.date': { it: '2025 — Presente', en: '2025 — Present' },
    'exp.edu1.title': { it: 'Laurea Magistrale in Fisica', en: 'Master\'s Degree in Physics' },
    'exp.edu1.org': { it: 'Università degli Studi di Milano — Particelle e Astroparticelle', en: 'University of Milan — Particle & Astroparticle Physics' },
    'exp.edu1.desc': {
      it: 'Percorso specialistico in fisica delle alte energie, fisica dei rivelatori (calorimetri elettromagnetici, tracciatori al silicio e simulazioni Geant4) e analisi statistica dei dati sperimentali.',
      en: 'Graduate specialization in high-energy physics, particle detectors (electromagnetic calorimeters, silicon trackers, and Geant4 simulations), and advanced statistical data analysis.'
    },

    'exp.edu2.date': { it: '2020 — 2024', en: '2020 — 2024' },
    'exp.edu2.title': { it: 'Laurea Triennale in Fisica', en: 'Bachelor\'s Degree in Physics' },
    'exp.edu2.org': { it: 'Università degli Studi di Milano — Voto: 105/110', en: 'University of Milan — Final Grade: 105/110' },
    'exp.edu2.desc': {
      it: 'Tesi sperimentale sulla collaborazione internazionale JUNO: sviluppo in C++/ROOT di una pipeline indipendente per l\'identificazione dei muoni cosmici dai primi dati grezzi della fase di riempimento, confrontata con gli algoritmi ufficiali.',
      en: 'Experimental thesis within the JUNO international collaboration: C++/ROOT independent analysis pipeline for cosmic muon identification on early raw filling-phase data, benchmarked against official collaboration algorithms.'
    },

    /* --- Skills --- */
    'skills.kicker': { it: '03 // Competenze', en: '03 // Technical Stack' },
    'skills.title': { it: 'Strumenti e Tecnologie', en: 'Tools & Technologies' },
    'skills.subtitle': {
      it: 'Linguaggi, framework di simulazione e strumentazione di laboratorio',
      en: 'Languages, simulation frameworks, and laboratory instrumentation'
    },
    'skills.cat1': { it: 'Programmazione & Simulazione', en: 'Programming & Simulation' },
    'skills.cat2': { it: 'Analisi Dati & Statistica', en: 'Data Analysis & Statistics' },
    'skills.cat3': { it: 'Laboratorio & Hardware', en: 'Laboratory & Hardware' },
    'skills.tag.stat': { it: 'Analisi Statistica', en: 'Statistical Analysis' },
    'skills.tag.detectors': { it: 'Rivelatori (PMT, Si)', en: 'Detectors (PMT, Si)' },
    'skills.tag.electronics': { it: 'Elettronica & DAQ', en: 'Electronics & DAQ' },
    'skills.tag.calibration': { it: 'Calibrazione Sensori', en: 'Sensor Calibration' },
    'skills.tag.setups': { it: 'Setup Sperimentali', en: 'Experimental Setups' },

    /* --- Projects --- */
    'projects.kicker': { it: '04 // Portfolio Scientifico', en: '04 // Scientific Portfolio' },
    'projects.title': { it: 'Progetti in Evidenza', en: 'Featured Projects' },
    'projects.subtitle': {
      it: 'Analisi dati sperimentali, simulazioni Geant4 e studi di fisica delle particelle con plot e presentazioni',
      en: 'Experimental data analyses, Geant4 simulations, and particle physics studies with plots and slides'
    },
    'projects.viewAll': { it: 'Esplora tutti gli 11 progetti', en: 'Explore all 11 projects' },
    'projects.filter.all': { it: 'Tutti', en: 'All' },
    'projects.filter.hep': { it: 'HEP & Astroparticelle', en: 'HEP & Astroparticles' },
    'projects.filter.detectors': { it: 'Geant4 & Rivelatori', en: 'Geant4 & Detectors' },
    'projects.filter.python': { it: 'Python', en: 'Python' },
    'projects.filter.cpp': { it: 'C++ / ROOT', en: 'C++ / ROOT' },
    'projects.filter.docs': { it: 'Con PDF / Slide', en: 'With PDF / Slides' },
    'projects.zoomPlot': { it: 'Ingrandisci plot', en: 'Zoom plot' },
    'projects.plotsLabel': { it: 'plot', en: 'plots' },
    'projects.highlightsTitle': { it: 'Punti chiave', en: 'Key highlights' },
    'projects.code': { it: 'GitHub ↗', en: 'GitHub ↗' },
    'projects.texSource': { it: 'Sorgente .tex ↗', en: '.tex Source ↗' },
    'projects.slides': { it: 'Slide PDF', en: 'Slides PDF' },
    'projects.thesis': { it: 'Tesi PDF', en: 'Thesis PDF' },
    'projects.report': { it: 'Report PDF', en: 'Report PDF' },
    'projects.labReport': { it: 'Relazione PDF', en: 'Lab Report PDF' },

    /* --- Home Teaching Teaser --- */
    'homeTeach.kicker': { it: '05 // Teaching & Archivio Appunti', en: '05 // Teaching & Study Archive' },
    'homeTeach.title': { it: 'Appunti, Esami Svolti e Didattica', en: 'Lecture Notes, Solved Exams & Tutoring' },
    'homeTeach.subtitle': {
      it: 'Appunti universitari (LaTeX e manoscritti), raccolte di temi d\'esame svolti e relazioni di laboratorio, consultabili direttamente in PDF sul sito',
      en: 'University lecture notes (LaTeX & handwritten), solved past exams, and lab reports — viewable directly in the built-in PDF reader'
    },
    'homeTeach.cta': { it: 'Apri la sezione Teaching', en: 'Open Teaching Archive' },
    'homeTeach.c1.kicker': { it: '8 CORSI · 660+ PP. ESAMI SVOLTI', en: '8 COURSES · 660+ PP. SOLVED EXAMS' },
    'homeTeach.c1.title': { it: 'Appunti (LaTeX & Manoscritti) + Esami', en: 'Lecture Notes & Solved Past Exams' },
    'homeTeach.c1.desc': {
      it: 'Appunti di Nucleare, Elettrodeboli, Geometria e Gruppi, Elettromagnetismo, Meccanica Analitica, Analisi e Geometria, più raccolte complete di esami svolti.',
      en: 'Lecture notes across Nuclear, Electroweak, Geometry & Groups, Electromagnetism, Analytical Mechanics, Analysis & Geometry, plus complete solved exam collections.'
    },
    'homeTeach.c1.link': { it: 'Sfoglia appunti ed esami →', en: 'Browse notes & exams →' },
    'homeTeach.c2.kicker': { it: '10 ESPERIMENTI CON PLOT', en: '10 LAB EXPERIMENTS' },
    'homeTeach.c2.title': { it: 'Archivio Relazioni di Laboratorio', en: 'Laboratory Reports Archive' },
    'homeTeach.c2.desc': {
      it: 'Dall\'Effetto Compton e dalla vita media dei muoni a Millikan, Michelson, ottica ed elettronica: ogni relazione include anteprima grafica e PDF.',
      en: 'From Compton scattering and cosmic muon lifetime to Millikan, Michelson, optics, and electronics — each with figure previews and PDF.'
    },
    'homeTeach.c2.link': { it: 'Esplora le relazioni →', en: 'Explore lab reports →' },
    'homeTeach.c3.kicker': { it: 'MATEMATICA & FISICA', en: 'MATH & PHYSICS' },
    'homeTeach.c3.title': { it: 'Lezioni Private & Preparazione TOLC', en: 'Private Tutoring & Exam Prep' },
    'homeTeach.c3.desc': {
      it: 'Supporto mirato per studenti delle superiori, recupero debiti e test universitari, online con lavagna condivisa o in presenza.',
      en: 'Tailored one-on-one tutoring for high-school students, exam recovery, and university entrance tests — online or in person.'
    },
    'homeTeach.c3.link': { it: 'Scopri il metodo →', en: 'See tutoring details →' },

    /* --- Projects Subpage --- */
    'projectsPage.kicker': { it: 'ARCHIVIO SCIENTIFICO & SOFTWARE', en: 'SCIENTIFIC & SOFTWARE CATALOG' },
    'projectsPage.title': { it: 'Tutti i Progetti', en: 'All Projects' },
    'projectsPage.subtitle': {
      it: 'Analisi dati per rivelatori, simulazioni Geant4/Monte Carlo e studi di fisica delle alte energie. Clicca sui plot per aprirli in alta definizione.',
      en: 'Detector data analyses, Geant4/Monte Carlo simulations, and high-energy physics studies. Click any plot to inspect it full-size.'
    },

    /* --- Teaching Subpage --- */
    'teachingPage.kicker': { it: 'ARCHIVIO DIDATTICO · NICOFAVA/LATEX', en: 'EDUCATIONAL ARCHIVE · NICOFAVA/LATEX' },
    'teachingPage.title': { it: 'Teaching, Appunti & Esami Svolti', en: 'Teaching, Notes & Solved Exams' },
    'teachingPage.subtitle': {
      it: 'Appunti universitari in LaTeX e manoscritti digitali, raccolte complete di temi d\'esame svolti, 10 relazioni di laboratorio con anteprime grafiche e lezioni private di Matematica e Fisica. Tutti i PDF si aprono direttamente qui.',
      en: 'University lecture notes (LaTeX and digital handwritten), complete collections of solved past exams, 10 experimental lab reports with plot previews, and private tutoring in Mathematics and Physics. All PDFs open directly on-site.'
    },
    'teachingPage.stat1': { it: 'Appunti di Corso', en: 'Course Notes' },
    'teachingPage.statExams': { it: 'Raccolte Esami', en: 'Exam Collections' },
    'teachingPage.stat2': { it: 'Relazioni di Lab', en: 'Lab Reports' },
    'teachingPage.repoBtn': { it: 'Repository NicoFava/Latex ↗', en: 'NicoFava/Latex Repo ↗' },
    'teaching.notes.kicker': { it: '01 // Dispense & Appunti dei Corsi', en: '01 // Lecture Notes & Handouts' },
    'teaching.notes.title': { it: 'Appunti Universitari (LaTeX & Manoscritti)', en: 'University Lecture Notes (LaTeX & Handwritten)' },
    'teaching.notes.subtitle': {
      it: 'Appunti completi dei corsi di Fisica e Matematica (UniMi): clicca sulle anteprime per ingrandirle o espandi gli argomenti prima di aprire il PDF.',
      en: 'Complete Physics and Mathematics lecture notes (UniMi): click any preview to zoom or expand the covered syllabus before opening the PDF.'
    },
    'teaching.notes.filter.all': { it: 'Tutti', en: 'All' },
    'teaching.notes.filter.handwritten': { it: 'Manoscritti', en: 'Handwritten' },
    'teaching.notes.filter.physics': { it: 'Fisica', en: 'Physics' },
    'teaching.notes.filter.math': { it: 'Matematica', en: 'Mathematics' },
    'teaching.format.handwritten': { it: 'Manoscritto', en: 'Handwritten' },
    'teaching.notes.showTopics': { it: 'Mostra argomenti trattati', en: 'Show covered topics' },
    'teaching.notes.hideTopics': { it: 'Nascondi argomenti', en: 'Hide topics' },
    'teaching.exams.kicker': { it: '02 // Esercitazione & Appelli Svolti', en: '02 // Practice & Worked Past Exams' },
    'teaching.exams.title': { it: 'Temi d\'Esame Svolti & Eserciziari', en: 'Solved Past Exams & Problem Sets' },
    'teaching.exams.subtitle': {
      it: 'Oltre 660 pagine di temi d\'esame svolti passo-passo (con testi originali) ed esercizi commentati. Clicca su una raccolta per ispezionare un\'anteprima e aprire il PDF.',
      en: 'Over 660 pages of step-by-step solved past exams (with original prompts) and worked problem sets. Click any collection to preview a sample page and open the full PDF.'
    },
    'teaching.exams.filter.all': { it: 'Tutte', en: 'All' },
    'teaching.exams.search': { it: 'Cerca esame o argomento (es. Zeeman, Gauge)...', en: 'Search exam or topic (e.g. Zeeman, Gauge)...' },
    'teaching.exams.empty': { it: 'Nessuna raccolta trovata con questo filtro.', en: 'No exam collections match this filter.' },
    'teaching.exams.zoomPage': { it: 'Ingrandisci pagina', en: 'Zoom sample page' },
    'teaching.labs.kicker': { it: '03 // Fisica Sperimentale UniMi', en: '03 // Experimental Physics UniMi' },
    'teaching.labs.title': { it: 'Archivio Relazioni di Laboratorio', en: 'Laboratory Reports Archive' },
    'teaching.labs.subtitle': {
      it: 'Clicca su una relazione per vedere il plot sperimentale, la sintesi della misura e aprire il PDF completo.',
      en: 'Click any report row to inspect its experimental plot, measurement summary, and open the full PDF.'
    },
    'teaching.labs.filter.all': { it: 'Tutte', en: 'All' },
    'teaching.labs.filter.nuclear': { it: 'Nucleare & Moderna', en: 'Nuclear & Modern' },
    'teaching.labs.filter.optics': { it: 'Ottica & Elettronica', en: 'Optics & Electronics' },
    'teaching.labs.filter.mechanics': { it: 'Meccanica & Acustica', en: 'Mechanics & Acoustics' },
    'teaching.labs.search': { it: 'Cerca esperimento (es. Compton)...', en: 'Search experiment (e.g. Compton)...' },
    'teaching.labs.preview': { it: 'Anteprima', en: 'Preview' },
    'teaching.labs.openPdf': { it: 'Apri PDF nel sito', en: 'Open PDF on-site' },
    'teaching.labs.empty': { it: 'Nessuna relazione trovata con questo filtro.', en: 'No lab reports match this filter.' },

    'teaching.tutor.kicker': { it: '04 // Lezioni Private & Mentoring', en: '04 // Private Tutoring & Mentoring' },
    'teaching.tutor.title': { it: 'Lezioni di Matematica e Fisica', en: 'Mathematics & Physics Tutoring' },
    'teaching.tutor.intro': {
      it: 'Oltre alla ricerca, seguo studenti delle scuole superiori e futuri universitari con un metodo pratico: capire la logica fisica e matematica dietro i problemi, invece di memorizzare formule a caso.',
      en: 'Alongside research, I tutor high-school and prospective university students with a clear goal: understanding the physical and mathematical logic behind problems rather than rote memorization.'
    },
    'teaching.tutor.p1.title': { it: 'Recupero Debiti & Verifiche', en: 'Exam Recovery & Tests' },
    'teaching.tutor.p1.desc': { it: 'Piani di studio mirati per colmare le lacune e affrontare verifiche o esami di riparazione con metodo e sicurezza.', en: 'Structured study plans to close gaps and prepare confidently for school tests or recovery exams.' },
    'teaching.tutor.p2.title': { it: 'Preparazione TOLC & Test', en: 'TOLC & University Entry' },
    'teaching.tutor.p2.desc': { it: 'Allenamento logico-matematico e ripasso mirato per i test d\'ingresso universitari in area STEM.', en: 'Logical training and targeted STEM revision for Italian university entrance exams (TOLC).' },
    'teaching.tutor.p3.title': { it: 'Lezioni Preparate in Anticipo', en: 'Zero Wasted Time' },
    'teaching.tutor.p3.desc': { it: 'Mi invii argomenti ed esercizi prima dell\'incontro: arrivo già con schemi pronti per sfruttare ogni minuto.', en: 'Send topics ahead of time so every session starts with prepared diagrams and curated exercises.' },
    'teaching.tutor.p4.title': { it: 'Supporto tra una Lezione e l\'Altra', en: 'Between-Session Support' },
    'teaching.tutor.p4.desc': { it: 'Se ti blocchi su un esercizio a casa, puoi scrivermi per un suggerimento metodologico rapido.', en: 'Stuck on a homework problem? Students can reach out for a quick methodological hint.' },
    'teaching.tutor.asideTitle': { it: 'Come funziona', en: 'How it works' },
    'teaching.tutor.asideDesc': { it: 'Lezioni individuali online (con videocamera e lavagna/tablet condiviso in tempo reale) oppure in presenza in zona Milano / Bergamo.', en: 'One-on-one sessions online (with live shared tablet whiteboard) or in person in the Milan / Bergamo area.' },
    'teaching.tutor.m1': { it: '· Livello: Scuole Superiori, TOLC, Fisica 1 / Analisi 1', en: '· Level: High School, TOLC, Intro Physics / Calculus' },
    'teaching.tutor.m2': { it: '· Formato: Online con tablet condiviso o in presenza', en: '· Format: Live shared whiteboard online or in person' },
    'teaching.tutor.m3': { it: '· Materiale: Schemi ed esercizi PDF a fine lezione', en: '· Materials: PDF notes & exercises after each session' },
    'teaching.tutor.cta': { it: 'Scrivimi per informazioni', en: 'Email for info' },

    /* --- Contact --- */
    'contact.kicker': { it: '06 // Contatti', en: '06 // Contact' },
    'contact.title': { it: 'Mettiamoci in contatto', en: 'Get in Touch' },
    'contact.subtitle': {
      it: 'Per collaborazioni, opportunità in ricerca o R&D, o informazioni su appunti e lezioni private, scrivimi direttamente.',
      en: 'For collaborations, research or R&D opportunities, or questions about lecture notes and tutoring, reach out directly.'
    },
    'contact.email': { it: 'Email Personale', en: 'Personal Email' },
    'contact.email.uni': { it: 'Email Istituzionale', en: 'University Email' },
    'contact.linkedin': { it: 'LinkedIn', en: 'LinkedIn' },
    'contact.github': { it: 'GitHub', en: 'GitHub' },
    'contact.copy': { it: 'Copia', en: 'Copy' },
    'contact.copied': { it: 'Copiata', en: 'Copied' },

    /* --- Footer --- */
    'footer.meta': { it: 'Milano · Fisica delle Particelle & R&D', en: 'Milan · Particle Physics & R&D' },

    /* --- PDF Modal --- */
    'pdf.openTab': { it: 'Nuova scheda ↗', en: 'New tab ↗' },
    'pdf.download': { it: 'Scarica PDF', en: 'Download PDF' },
    'pdf.source': { it: 'Sorgente .tex ↗', en: '.tex Source ↗' },
    'pdf.folder': { it: 'Cartella GitHub ↗', en: 'GitHub Folder ↗' },
    'pdf.close': { it: 'Chiudi', en: 'Close' },
    'pdf.loading': { it: 'Caricamento PDF dal repository NicoFava/Latex...', en: 'Loading PDF from NicoFava/Latex repository...' },
    'pdf.error': { it: 'Impossibile caricare l\'anteprima inline. Apri il documento direttamente su GitHub.', en: 'Unable to render inline preview. Open the document directly on GitHub.' },
    'pdf.openGithub': { it: 'Apri su GitHub ↗', en: 'Open on GitHub ↗' },

    /* --- Blog & 404 --- */
    'coming.blog.code': { it: 'STATO // IN PREPARAZIONE', en: 'STATUS // IN PREPARATION' },
    'coming.blog.title': { it: 'Note e Articoli in Arrivo', en: 'Notes & Articles Coming Soon' },
    'coming.blog.text': {
      it: 'Nel frattempo trovi già appunti completi, 10 relazioni di laboratorio e progetti con plot interattivi nelle sezioni Progetti e Teaching.',
      en: 'In the meantime, complete LaTeX lecture notes, 10 lab reports, and projects with interactive plots are live in the Projects and Teaching sections.'
    },
    'coming.backHome': { it: '← Torna alla Home', en: '← Back to Home' },

    'error404.badge': { it: 'ERRORE 404 // TRACCIA NON RILEVATA', en: 'ERROR 404 // TRACK NOT DETECTED' },
    'error404.title': { it: 'Particella fuori dal rivelatore', en: 'Particle Escaped the Detector' },
    'error404.text': {
      it: 'La pagina richiesta non esiste o è stata spostata. Torna alla Home oppure esplora Progetti e Teaching.',
      en: 'The requested page does not exist or has been moved. Return Home or browse Projects and Teaching.'
    }
  };

  let currentLang = localStorage.getItem('lang') || detectLang();

  function detectLang() {
    const browserLang = navigator.language || navigator.userLanguage || 'it';
    return browserLang.toLowerCase().startsWith('it') ? 'it' : 'en';
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[key] && translations[key][currentLang]) {
        el.innerHTML = translations[key][currentLang];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[key] && translations[key][currentLang]) {
        el.setAttribute('placeholder', translations[key][currentLang]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (translations[key] && translations[key][currentLang]) {
        el.setAttribute('aria-label', translations[key][currentLang]);
        if (el.hasAttribute('title')) {
          el.setAttribute('title', translations[key][currentLang]);
        }
      }
    });

    document.documentElement.lang = currentLang;

    const pageKey = document.body ? document.body.getAttribute('data-page') : null;
    if (pageKey && pageMeta[pageKey]) {
      if (pageMeta[pageKey].title[currentLang]) {
        document.title = pageMeta[pageKey].title[currentLang];
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pageMeta[pageKey].description[currentLang]) {
        metaDesc.setAttribute('content', pageMeta[pageKey].description[currentLang]);
      }
    }

    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('.cv-lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-open-cv') === currentLang);
    });

    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: currentLang } }));
  }

  window.i18n = {
    t: function (key) {
      if (translations[key] && translations[key][currentLang]) {
        return translations[key][currentLang];
      }
      return key;
    },
    getLang: function () {
      return currentLang;
    },
    setLang: function (lang) {
      if (lang !== 'it' && lang !== 'en') return;
      currentLang = lang;
      localStorage.setItem('lang', lang);
      applyTranslations();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    applyTranslations();
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.addEventListener('click', function () {
        window.i18n.setLang(this.dataset.lang);
      });
    });
  });
})();
