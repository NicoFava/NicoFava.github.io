/* ===================================================================
   TEACHING.JS — Bilingual Academic Notes, Solved Exams & Lab Reports
   Powered by NicoFava/Latex (LaTeX + appunti_vari handwritten PDFs)
   with real figure/page galleries, filters, search & in-site PDFs.
   =================================================================== */

(function () {
  'use strict';

  const notesContainer = document.getElementById('teaching-notes-grid');
  const notesFilters = document.getElementById('teaching-notes-filters');
  const examsContainer = document.getElementById('teaching-exams-list');
  const examsFilters = document.getElementById('teaching-exams-filters');
  const examsSearch = document.getElementById('teaching-exams-search');
  const labsContainer = document.getElementById('teaching-labs-list');
  const labsFilters = document.getElementById('teaching-labs-filters');
  const labsSearch = document.getElementById('teaching-labs-search');
  if (!notesContainer && !examsContainer && !labsContainer) return;

  const DOC_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>';

  const COURSE_NOTES = [
    {
      id: 'elettrodeboli',
      format: 'latex',
      area: 'physics',
      typeIt: 'MAGISTRALE · 20 LEZIONI',
      typeEn: 'MSC · 20 LECTURES',
      profIt: 'Appunti del corso del Prof. Francesco Ragusa (UniMi)',
      profEn: 'Lecture notes from Prof. Francesco Ragusa\'s course (UniMi)',
      size: '6.8 MB · PDF + .tex',
      titleIt: 'Interazioni Elettrodeboli',
      titleEn: 'Electroweak Interactions',
      descIt: 'Appunti completi in LaTeX delle 20 lezioni del Prof. Francesco Ragusa: meccanica quantistica relativistica (KG e Dirac), QFT, teoria di Fermi, violazione C/CP, correnti neutre, unificazione SU(2)L × U(1)Y e meccanismo di Higgs.',
      descEn: 'Complete LaTeX notes across 20 lectures by Prof. Francesco Ragusa: relativistic QM (KG & Dirac), QFT, Fermi theory, C/CP violation, neutral currents, SU(2)L × U(1)Y unification, and the Higgs mechanism.',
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
      id: 'nucleare',
      format: 'latex',
      area: 'physics',
      typeIt: 'TRIENNALE · 18 LEZIONI',
      typeEn: 'BSC · 18 LECTURES',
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
      id: 'geometria-gruppi',
      format: 'handwritten',
      area: 'physics',
      typeIt: 'CORSO · 187 PAGINE',
      typeEn: 'COURSE · 187 PAGES',
      profIt: 'Metodi Matematici della Fisica · UniMi',
      profEn: 'Mathematical Methods for Physics · UniMi',
      size: '51.2 MB · PDF',
      titleIt: 'Metodi Matematici: Geometria e Gruppi 1',
      titleEn: 'Mathematical Methods: Geometry & Groups I',
      descIt: 'Appunti manoscritti digitali completi dedicati a tensori, geometria differenziale, forme differenziali e teoria dei gruppi continui di Lie, con derivazioni esplicite di algebre e rappresentazioni di spin.',
      descEn: 'Complete digital handwritten lecture notes covering tensors, differential geometry, differential forms, and continuous Lie groups, with step-by-step derivations of Lie algebras and spin representations.',
      topicsIt: [
        'Tensori, trasformazioni di coordinate ammissibili e analisi tensoriale in spazi curvi',
        'Forme differenziali, derivata esterna, duale di Hodge, divergenza e Laplaciano',
        'Azioni infinitesime, gruppi e algebre di Lie, generatori delle rotazioni SO(3)',
        'Rappresentazioni irriducibili, operatori di innalzamento/abbassamento e algebra dello spin'
      ],
      topicsEn: [
        'Tensors, admissible coordinate transformations, and tensor analysis on curved spaces',
        'Differential forms, exterior derivative, Hodge dual, divergence, and Laplacian',
        'Infinitesimal actions, Lie groups and algebras, and SO(3) rotation generators',
        'Irreducible representations, ladder operators, and angular-momentum / spin algebra'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/metodi_matematici.jpg',
          shortIt: 'Azioni infinitesime e gruppi di Lie',
          shortEn: 'Infinitesimal actions & Lie groups',
          captionIt: 'Estratto degli appunti manoscritti di Geometria e Gruppi 1: rotazioni infinitesime vicine all\'identità e idea dei generatori di Lie.',
          captionEn: 'Excerpt from Geometry & Groups I handwritten notes: infinitesimal rotations near the identity and Lie group generators.'
        }
      ],
      latexPdf: 'appunti_vari/Metodi Matematici della fisica Geometria e Gruppi 1.pdf'
    },
    {
      id: 'elettromagnetismo',
      format: 'handwritten',
      area: 'physics',
      typeIt: 'TRIENNALE · 172 PAGINE (2 VOL.)',
      typeEn: 'BSC · 172 PAGES (2 VOL.)',
      profIt: 'Corso completo di Elettromagnetismo · UniMi',
      profEn: 'Full Electromagnetism Course · UniMi',
      size: '14.9 + 23.5 MB',
      titleIt: 'Elettromagnetismo (Parte I & II)',
      titleEn: 'Electromagnetism (Parts I & II)',
      descIt: 'Appunti manoscritti integrali dell\'intero corso divisi in due volumi: Parte I (69 pp.) su elettrostatica, condensatori, dielettrici e correnti; Parte II (103 pp.) su magnetostatica, induzione, Maxwell e onde EM.',
      descEn: 'Complete digital handwritten notes split into two volumes: Part I (69 pp.) on electrostatics, capacitors, dielectrics, and currents; Part II (103 pp.) on magnetostatics, induction, Maxwell equations, and EM waves.',
      topicsIt: [
        'Parte I (Lez. 1–19): legge di Coulomb, Gauss, pressione elettrostatica, condensatori, dielettrici e densità di corrente',
        'Parte II (Lez. 20–35+): rotore, teoremi di Gauss e Stokes, potenziale vettore e campo di dipolo magnetico',
        'Legge di Faraday-Lenz, forza elettromotrice indotta, mutua/autoinduzione ed energia magnetica',
        'Equazioni di Maxwell nel vuoto e nei mezzi, radiazione ed equazione d\'onda elettromagnetica'
      ],
      topicsEn: [
        'Part I (Lec. 1–19): Coulomb & Gauss laws, electrostatic pressure, capacitors, dielectrics, and current density',
        'Part II (Lec. 20–35+): curl, Gauss & Stokes theorems, vector potential, and magnetic dipole field',
        'Faraday-Lenz induction law, motional EMF, inductance, and magnetic field energy',
        'Maxwell\'s equations in vacuum and media, radiation, and electromagnetic wave equation'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/elettromagnetismo_1.jpg',
          shortIt: 'Parte I · Pressione elettrostatica',
          shortEn: 'Part I · Electrostatic pressure',
          captionIt: 'Elettromagnetismo Parte I (p. 14): derivazione della forza su uno strato di carica sferico e della pressione elettrostatica.',
          captionEn: 'Electromagnetism Part I (p. 14): derivation of force on a spherical charge layer and electrostatic pressure.'
        },
        {
          src: '../assets/img/previews/teaching/elettromagnetismo_2.jpg',
          shortIt: 'Parte II · Potenziale vettore',
          shortEn: 'Part II · Vector potential',
          captionIt: 'Elettromagnetismo Parte II (p. 21): calcolo del potenziale vettore A(r) e del campo magnetico di una spira in coordinate sferiche.',
          captionEn: 'Electromagnetism Part II (p. 21): vector potential A(r) and magnetic field of a current loop in spherical coordinates.'
        }
      ],
      pdfs: [
        {
          labelIt: 'Parte I (14.9 MB)',
          labelEn: 'Part I (14.9 MB)',
          titleIt: 'Elettromagnetismo — Parte I (69 pp.)',
          titleEn: 'Electromagnetism — Part I (69 pp.)',
          path: 'appunti_vari/Elettromagnetismo I.pdf'
        },
        {
          labelIt: 'Parte II (23.5 MB)',
          labelEn: 'Part II (23.5 MB)',
          titleIt: 'Elettromagnetismo — Parte II (103 pp.)',
          titleEn: 'Electromagnetism — Part II (103 pp.)',
          path: 'appunti_vari/Elettromagnetismo II.pdf'
        }
      ],
      folderPath: 'appunti_vari'
    },
    {
      id: 'meccanica-analitica',
      format: 'handwritten',
      area: 'physics',
      typeIt: 'TRIENNALE · 74 PAGINE',
      typeEn: 'BSC · 74 PAGES',
      profIt: 'Appunti per ripasso orale · UniMi',
      profEn: 'Oral exam review notes · UniMi',
      size: '10.2 MB · PDF',
      titleIt: 'Meccanica Analitica',
      titleEn: 'Analytical Mechanics',
      descIt: 'Appunti completi di ripasso per l\'esame orale: sistemi dinamici, vincoli olonomi e anolonomi, formalismo lagrangiano, calcolo delle variazioni e principio di minima azione.',
      descEn: 'Complete review notes for the oral exam covering dynamical systems, holonomic and non-holonomic constraints, Lagrangian mechanics, calculus of variations, and the principle of least action.',
      topicsIt: [
        'Equazioni differenziali del moto, problema di Cauchy e spazio delle configurazioni',
        'Vincoli olonomi/anolonomi, rango della matrice jacobiana e coordinate generalizzate',
        'Lagrangiane naturali, matrice cinetica e derivazione delle equazioni di Eulero-Lagrange',
        'Funzionale azione, calcolo delle variazioni e principio di Hamilton'
      ],
      topicsEn: [
        'Differential equations of motion, Cauchy problem, and configuration space',
        'Holonomic/non-holonomic constraints, Jacobian rank condition, and generalized coordinates',
        'Natural Lagrangians, kinetic matrix, and derivation of Euler-Lagrange equations',
        'Action functional, calculus of variations, and Hamilton\'s principle'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/meccanica_analitica.jpg',
          shortIt: 'Vincoli olonomi e corpo rigido',
          shortEn: 'Holonomic constraints & rigid body',
          captionIt: 'Estratto degli appunti di Meccanica Analitica (p. 15): definizione di vincoli olonomi, condizione sul rango jacobiano ed esempi geometrici.',
          captionEn: 'Excerpt from Analytical Mechanics notes (p. 15): holonomic constraints definition, Jacobian rank condition, and geometric examples.'
        }
      ],
      latexPdf: 'appunti_vari/Meccanica Analitica.pdf'
    },
    {
      id: 'analisi-1',
      format: 'handwritten',
      area: 'math',
      typeIt: 'TRIENNALE · 55 PAGINE',
      typeEn: 'BSC · 55 PAGES',
      profIt: 'Ripasso orale · Matematica per la Fisica (UniMi)',
      profEn: 'Oral exam review · Mathematics for Physics (UniMi)',
      size: '9.1 MB · PDF',
      titleIt: 'Analisi Matematica 1',
      titleEn: 'Mathematical Analysis I',
      descIt: 'Sintesi ordinata di definizioni, teoremi e dimostrazioni per l\'esame orale di Analisi 1: costruzione del campo reale, topologia degli spazi metrici, serie numeriche, limiti, continuità e calcolo differenziale.',
      descEn: 'Structured summary of definitions, theorems, and proofs for Analysis I: real numbers, metric space topology, numerical series, limits, continuity, and single-variable differential calculus.',
      topicsIt: [
        'Proprietà di Q e R, irrazionalità di √2, spazi euclidei e teorema di Hausdorff',
        'Punti interni, di frontiera, isolati e di accumulazione in spazi metrici',
        'Serie geometriche, serie telescopiche (Mengoli) e criterio di convergenza di Cauchy',
        'Continuità, punti di non derivabilità (angolosi, cuspidi, tangenti verticali) e derivata dell\'inversa'
      ],
      topicsEn: [
        'Properties of Q and R, irrationality of √2, Euclidean spaces, and Hausdorff theorem',
        'Interior, boundary, isolated, and limit points in metric spaces',
        'Geometric & telescoping series (Mengoli) and Cauchy convergence criterion',
        'Continuity, non-differentiable points (corners, cusps, vertical tangents), and inverse derivative'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/analisi1.jpg',
          shortIt: 'Punti singolari e cuspidi',
          shortEn: 'Singular points & cusps',
          captionIt: 'Estratto di Analisi Matematica 1 (p. 45): classificazione dei punti di non derivabilità notevoli con limiti destro/sinistro e grafici.',
          captionEn: 'Excerpt from Analysis I notes (p. 45): classification of non-differentiable points with one-sided limits and sketches.'
        }
      ],
      latexPdf: 'appunti_vari/Analisi Matematica 1.pdf'
    },
    {
      id: 'analisi-2',
      format: 'handwritten',
      area: 'math',
      typeIt: 'TRIENNALE · 50 PAGINE',
      typeEn: 'BSC · 50 PAGES',
      profIt: 'Ripasso orale · Matematica per la Fisica (UniMi)',
      profEn: 'Oral exam review · Mathematics for Physics (UniMi)',
      size: '7.8 MB · PDF',
      titleIt: 'Analisi Matematica 2',
      titleEn: 'Mathematical Analysis II',
      descIt: 'Appunti completi per il ripasso orale di Analisi 2: teoria dell\'integrazione secondo Riemann, integrali impropri, calcolo differenziale in più variabili, formula di Taylor e problema di Cauchy.',
      descEn: 'Complete oral-exam review notes for Analysis II: Riemann integration, improper integrals, multivariable differential calculus, Taylor\'s formula, and ODE Cauchy problems.',
      topicsIt: [
        'Primitive, funzione di Heaviside, proprietà di Darboux e calcolo integrale di Riemann',
        'Integrali generalizzati (impropri) su intervalli illimitati e funzioni illimitate',
        'Differenziabilità in R^n, differenziali di ordine k, notazione multi-indice e formula di Taylor',
        'Equazioni differenziali ordinarie, riduzione a sistemi del primo ordine e problema di Cauchy'
      ],
      topicsEn: [
        'Antiderivatives, Heaviside function, Darboux property, and Riemann integration',
        'Improper integrals on unbounded domains and for unbounded functions',
        'Differentiability in R^n, k-th order differentials, multi-index notation, and Taylor\'s theorem',
        'Ordinary differential equations, reduction to first-order systems, and Cauchy problem'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/analisi2.jpg',
          shortIt: 'Integrali & funzione di Heaviside',
          shortEn: 'Integrals & Heaviside function',
          captionIt: 'Estratto di Analisi Matematica 2 (p. 1): introduzione al calcolo integrale di Riemann, primitive e controesempio con la funzione di Heaviside.',
          captionEn: 'Excerpt from Analysis II notes (p. 1): Riemann integral calculus, antiderivatives, and Heaviside counterexample.'
        }
      ],
      latexPdf: 'appunti_vari/Analisi Matematica 2.pdf'
    },
    {
      id: 'geometria-1',
      format: 'handwritten',
      area: 'math',
      typeIt: 'TRIENNALE · 56 PAGINE',
      typeEn: 'BSC · 56 PAGES',
      profIt: 'Riassunto completo · Algebra Lineare e Geometria (UniMi)',
      profEn: 'Complete summary · Linear Algebra & Geometry (UniMi)',
      size: '8.9 MB · PDF',
      titleIt: 'Geometria I',
      titleEn: 'Geometry I (Linear Algebra)',
      descIt: 'Riassunto completo di algebra lineare e geometria euclidea: relazioni di equivalenza, spazi vettoriali e basi, applicazioni lineari, determinante tramite gruppo simmetrico, prodotti scalari e basi ortonormali.',
      descEn: 'Complete summary of linear algebra and Euclidean geometry: equivalence relations, vector spaces and bases, linear maps, determinant via symmetric group, inner products, and orthonormal bases.',
      topicsIt: [
        'Relazioni di equivalenza, insiemi quoziente e partizioni',
        'Spazi vettoriali finitamente generati, esistenza ed equicardinalità della base, algoritmo degli scarti',
        'Matrici equivalenti, gruppo delle permutazioni S_n e definizione combinatoria del determinante',
        'Spazi vettoriali euclidei, angoli, sottospazi ortogonali e basi ortonormali'
      ],
      topicsEn: [
        'Equivalence relations, quotient sets, and partitions',
        'Finitely generated vector spaces, basis existence/dimension, and basis extraction',
        'Equivalent matrices, symmetric group S_n, and combinatorial definition of determinant',
        'Euclidean vector spaces, angles, orthogonal complements, and orthonormal bases'
      ],
      figures: [
        {
          src: '../assets/img/previews/teaching/geometria1.jpg',
          shortIt: 'Ortogonalità e basi ortonormali',
          shortEn: 'Orthogonality & orthonormal bases',
          captionIt: 'Estratto di Geometria I (p. 45): angolo tra vettori, prodotto scalare, sottospazio ortogonale e teorema sulle basi ortonormali.',
          captionEn: 'Excerpt from Geometry I notes (p. 45): angle between vectors, inner product, orthogonal subspace, and orthonormal bases.'
        }
      ],
      latexPdf: 'appunti_vari/Geometria I.pdf'
    }
  ];

  const SOLVED_EXAMS = [
    {
      id: 'EX-01',
      format: 'handwritten',
      catIt: 'Elettromagnetismo · 178 pp.',
      catEn: 'Electromagnetism · 178 pp.',
      titleIt: 'Elettromagnetismo — Raccolta Completa Temi d\'Esame Svolti',
      titleEn: 'Electromagnetism — Complete Solved Past Exams Collection',
      summaryIt: 'Risoluzione completa passo-passo della quasi totalità degli appelli pubblicati sul sito del corso: condensatori con dielettrici elastici, potenziali e trasformazioni di gauge, circuiti RC/RL, correnti di spostamento, induzione elettromagnetica e onde.',
      summaryEn: 'Step-by-step worked solutions covering nearly all past exams from the course website: capacitors with elastic dielectrics, potentials and gauge transformations, RC/RL circuits, displacement currents, electromagnetic induction, and waves.',
      tags: ['Equazioni di Maxwell', 'Dielettrici', 'Gauge', 'Induzione', 'Manoscritto'],
      size: '90.9 MB',
      figures: [
        {
          src: '../assets/img/previews/teaching/esami_em.jpg',
          captionIt: 'Elettromagnetismo · Appello 24 Giugno 2022: condensatore con dielettrico elastico, equilibrio meccanico-elettrico e svolgimento.',
          captionEn: 'Electromagnetism · June 24, 2022 exam: capacitor with elastic dielectric, mechanical-electrical equilibrium, and worked solution.'
        },
        {
          src: '../assets/img/previews/teaching/esami_em_cover.jpg',
          captionIt: 'Copertina Equazioni di Maxwell e svolgimento di un esercizio su potenziali elettrodinamici e trasformazioni di gauge (p. 36).',
          captionEn: 'Maxwell equations cover page alongside a worked problem on electrodynamic potentials and gauge transformations (p. 36).'
        }
      ],
      latexPdf: 'appunti_vari/Elettromagnetismo_esami.pdf',
      sourceType: 'folder'
    },
    {
      id: 'EX-02',
      format: 'handwritten',
      catIt: 'Meccanica Quantistica · 29 appelli (150 pp.)',
      catEn: 'Quantum Mechanics · 29 exams (150 pp.)',
      titleIt: 'Meccanica Quantistica — 29 Temi d\'Esame Svolti (2015–2023)',
      titleEn: 'Quantum Mechanics — 29 Solved Past Exams (2015–2023)',
      summaryIt: 'Ventinove appelli scritti (dal 2015 al 2023) completi di testo originale e svolgimento dettagliato: particella in campo magnetico e livelli di Landau, operatori di traslazione e degenerazione, teoria delle perturbazioni, teorema del viriale, atomo di idrogeno e dinamica di spin.',
      summaryEn: 'Twenty-nine complete written exams (2015–2023) with original prompts and full derivations: particle in a magnetic field / Landau levels, translation operators & degeneracy theorems, perturbation theory, virial theorem, hydrogen atom, and spin evolution.',
      tags: ['29 Appelli', 'Perturbazioni', 'Spin', 'Landau', 'Manoscritto'],
      size: '28.8 MB',
      figures: [
        {
          src: '../assets/img/previews/teaching/esami_mq.jpg',
          captionIt: 'Meccanica Quantistica (p. 31): operatore di traslazione T₃(δ), invarianza dello spettro dell\'oscillatore armonico e teorema di degenerazione.',
          captionEn: 'Quantum Mechanics (p. 31): translation operator T₃(δ), harmonic oscillator spectrum invariance, and degeneracy theorem.'
        }
      ],
      latexPdf: 'appunti_vari/Meccanica Quantistica_esami.pdf',
      sourceType: 'folder'
    },
    {
      id: 'EX-03',
      format: 'handwritten',
      catIt: 'Struttura della Materia 1 · 289 pp.',
      catEn: 'Structure of Matter I · 289 pp.',
      titleIt: 'Struttura della Materia 1 — Raccolta Temi d\'Esame Svolti',
      titleEn: 'Structure of Matter I — Solved Past Exams Collection',
      summaryIt: 'Raccolta estesa di 289 pagine di esercizi e temi d\'esame risolti con calcoli numerici espliciti: transizioni di dipolo elettrico e termini spettroscopici, effetto Zeeman, esperimenti di Stern-Gerlach e fattori di Landé g_J, spettroscopia rotazionale/vibrazionale (HCl/DCl) e statistica quantistica.',
      summaryEn: 'Extensive 289-page collection of worked exams with full numerical calculations: electric dipole transitions and spectroscopic terms, Zeeman splitting, Stern-Gerlach experiments and Landé g_J factors, molecular spectroscopy (HCl/DCl), and quantum statistical mechanics.',
      tags: ['Spettroscopia Atomica', 'Stern-Gerlach', 'Zeeman', 'Molecole', 'Manoscritto'],
      size: '65.1 MB',
      figures: [
        {
          src: '../assets/img/previews/teaching/esami_struttura.jpg',
          captionIt: 'Struttura della Materia 1 (p. 58): esercizio svolto sull\'esperimento di Stern-Gerlach con fasci di atomi di Nickel (³F₄ e ³D₃) e schema del magnete.',
          captionEn: 'Structure of Matter I (p. 58): worked Stern-Gerlach problem on Nickel atom beams (³F₄ and ³D₃) with magnet deflection schematic.'
        }
      ],
      latexPdf: 'appunti_vari/Struttura della Materia 1_esami.pdf',
      sourceType: 'folder'
    },
    {
      id: 'EX-04',
      format: 'handwritten',
      catIt: 'Metodi Matematici · 45 pp.',
      catEn: 'Mathematical Methods · 45 pp.',
      titleIt: 'Metodi Matematici della Fisica — Temi d\'Esame Svolti',
      titleEn: 'Mathematical Methods for Physics — Solved Past Exams',
      summaryIt: 'Temi d\'esame svolti (Corso A e archivio Prof. Molinari): integrali complessi tramite residui, mappe conformi, sviluppi di Laurent, spazi di Hilbert e lemma di Riesz, convergenza di distribuzioni temperate in S\'(R) ed equazioni integrali via trasformata di Fourier.',
      summaryEn: 'Worked past exams (Course A & Prof. Molinari archive): complex contour integrals via residues, conformal mappings, Laurent expansions, Hilbert spaces & Riesz lemma, tempered distributions in S\'(R), and Fourier integral equations.',
      tags: ['Analisi Complessa', 'Spazi di Hilbert', 'Distribuzioni', 'Fourier', 'Manoscritto'],
      size: '7.6 MB',
      figures: [
        {
          src: '../assets/img/previews/teaching/esami_mmf.jpg',
          captionIt: 'Metodi Matematici (p. 23 · Esame 11 Settembre 2017): immagine della circonferenza unitaria e degli assi tramite mappa conforme w = z/(1+z).',
          captionEn: 'Mathematical Methods (p. 23 · Sept 11, 2017 exam): image of the unit circle and coordinate axes under conformal map w = z/(1+z).'
        }
      ],
      latexPdf: 'appunti_vari/Metodi Matematici della fisica_esami.pdf',
      sourceType: 'folder'
    },
    {
      id: 'EX-05',
      format: 'latex',
      catIt: 'Fisica Nucleare & Rivelatori · LaTeX',
      catEn: 'Nuclear & Detector Physics · LaTeX',
      titleIt: 'Raccolta di Esercizi Svolti — Fisica Moderna e Rivelatori',
      titleEn: 'Worked Problem Set — Modern & Detector Physics',
      summaryIt: 'Raccolta commentata in LaTeX con passaggi completi, stime numeriche e grafici su perdita di energia (curva di Bethe-Bloch), cinematica relativistica degli urti, decadimenti a 2 e 3 corpi, attenuazione fotoni ed efficienza di rivelazione.',
      summaryEn: 'Typeset LaTeX problem set with full derivations, numerical estimates, and plots covering Bethe-Bloch energy loss, relativistic kinematics, 2- and 3-body decays, photon attenuation, and detector efficiency.',
      tags: ['Bethe-Bloch', 'Cinematica Relativistica', 'Rivelatori', 'LaTeX'],
      size: '3.4 MB',
      figures: [
        {
          src: '../assets/img/previews/teaching/esercizi.jpg',
          captionIt: 'Curva di perdita di energia Bethe-Bloch dalla raccolta di esercizi svolti in LaTeX su interazione radiazione-materia.',
          captionEn: 'Bethe-Bloch stopping power curve from the LaTeX worked problem set on radiation-matter interactions.'
        }
      ],
      latexPdf: 'Relazioni/esercizi/main.pdf',
      sourceType: 'tex'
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

  let activeNoteFilter = 'all';
  let activeExamFilter = 'all';
  let examSearchQuery = '';
  let openExamId = 'EX-01';
  let activeLabCat = 'all';
  let labSearchQuery = '';
  let openLabId = 'LAB-01';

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

  /* ==================== 01. COURSE NOTES ==================== */
  function matchesNoteFilter(note, filterId) {
    if (filterId === 'all') return true;
    if (filterId === 'latex' || filterId === 'handwritten') return note.format === filterId;
    if (filterId === 'physics' || filterId === 'math') return note.area === filterId;
    return true;
  }

  function renderNotesFilters() {
    if (!notesFilters) return;
    const defs = [
      { id: 'all', label: t('teaching.notes.filter.all', 'Tutti') },
      { id: 'latex', label: 'LaTeX' },
      { id: 'handwritten', label: t('teaching.notes.filter.handwritten', 'Manoscritti') },
      { id: 'physics', label: t('teaching.notes.filter.physics', 'Fisica') },
      { id: 'math', label: t('teaching.notes.filter.math', 'Matematica') }
    ];

    notesFilters.innerHTML = defs.map(f => {
      const count = COURSE_NOTES.filter(n => matchesNoteFilter(n, f.id)).length;
      return `
        <button type="button" class="filter-pill${activeNoteFilter === f.id ? ' active' : ''}" data-note-filter="${f.id}" aria-pressed="${activeNoteFilter === f.id}">
          <span>${f.label}</span>
          <span class="filter-count">[${count}]</span>
        </button>
      `;
    }).join('');
  }

  function renderNotes() {
    if (!notesContainer) return;
    renderNotesFilters();
    const lang = getLang();
    const filtered = COURSE_NOTES.filter(n => matchesNoteFilter(n, activeNoteFilter));

    notesContainer.innerHTML = filtered.map(note => {
      const title = lang === 'en' ? note.titleEn : note.titleIt;
      const type = lang === 'en' ? note.typeEn : note.typeIt;
      const prof = lang === 'en' ? note.profEn : note.profIt;
      const desc = lang === 'en' ? note.descEn : note.descIt;
      const topics = lang === 'en' ? note.topicsEn : note.topicsIt;
      const fig = note.figures[0];
      const figShort = lang === 'en' ? fig.shortEn : fig.shortIt;
      const figCap = lang === 'en' ? fig.captionEn : fig.captionIt;
      const countText = note.figures.length > 1
        ? `${note.figures.length} ${lang === 'en' ? 'previews' : 'anteprime'}`
        : t('projects.zoomPlot', 'Ingrandisci');

      const isLatex = note.format === 'latex';
      const badgeLabel = isLatex ? 'LaTeX' : t('teaching.format.handwritten', 'Manoscritto');
      const badgeClass = isLatex ? 'is-latex' : 'is-handwritten';

      const folder = note.folderPath || (note.latexPdf ? note.latexPdf.split('/').slice(0, -1).join('/') : 'appunti_vari');
      const ghUrl = window.SiteViewer ? window.SiteViewer.latexTreeUrl(folder) : 'https://github.com/NicoFava/Latex';
      const secondaryLabel = isLatex
        ? t('projects.texSource', 'Sorgente .tex ↗')
        : t('pdf.folder', 'Cartella GitHub ↗');

      let pdfButtonsHtml = '';
      if (note.pdfs && note.pdfs.length) {
        pdfButtonsHtml = note.pdfs.map(p => {
          const btnLabel = lang === 'en' ? p.labelEn : p.labelIt;
          const modalTitle = lang === 'en' ? p.titleEn : p.titleIt;
          return `
            <button type="button" class="btn-doc" data-latex-pdf="${p.path}" data-pdf-title="${modalTitle}" data-source-type="${isLatex ? 'tex' : 'folder'}">
              ${DOC_ICON}
              <span>${btnLabel}</span>
            </button>
          `;
        }).join('');
      } else {
        pdfButtonsHtml = `
          <button type="button" class="btn-doc" data-latex-pdf="${note.latexPdf}" data-pdf-title="${title}" data-source-type="${isLatex ? 'tex' : 'folder'}">
            ${DOC_ICON}
            <span>${t('teaching.labs.openPdf', 'Apri PDF nel sito')}</span>
          </button>
        `;
      }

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
              <div class="note-meta-left">
                <span class="note-format-badge ${badgeClass}">${badgeLabel}</span>
                <span class="note-meta-type">${type}</span>
              </div>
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
              ${pdfButtonsHtml}
              <a href="${ghUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-secondary">
                ${secondaryLabel}
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ==================== 02. SOLVED EXAMS & EXERCISES ==================== */
  function renderExamsFilters() {
    if (!examsFilters) return;
    const defs = [
      { id: 'all', label: t('teaching.exams.filter.all', 'Tutte') },
      { id: 'handwritten', label: t('teaching.notes.filter.handwritten', 'Manoscritti') },
      { id: 'latex', label: 'LaTeX' }
    ];

    examsFilters.innerHTML = defs.map(f => {
      const count = f.id === 'all' ? SOLVED_EXAMS.length : SOLVED_EXAMS.filter(e => e.format === f.id).length;
      return `
        <button type="button" class="filter-pill${activeExamFilter === f.id ? ' active' : ''}" data-exam-filter="${f.id}" aria-pressed="${activeExamFilter === f.id}">
          <span>${f.label}</span>
          <span class="filter-count">[${count}]</span>
        </button>
      `;
    }).join('');
  }

  function renderExams() {
    if (!examsContainer) return;
    renderExamsFilters();

    const lang = getLang();
    const q = examSearchQuery.trim().toLowerCase();

    const filtered = SOLVED_EXAMS.filter(item => {
      if (activeExamFilter !== 'all' && item.format !== activeExamFilter) return false;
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
      examsContainer.innerHTML = `<div class="lab-empty">${t('teaching.exams.empty', 'Nessuna raccolta trovata con questo filtro.')}</div>`;
      return;
    }

    examsContainer.innerHTML = filtered.map(item => {
      const isOpen = openExamId === item.id;
      const title = lang === 'en' ? item.titleEn : item.titleIt;
      const cat = lang === 'en' ? item.catEn : item.catIt;
      const summary = lang === 'en' ? item.summaryEn : item.summaryIt;
      const fig = item.figures[0];
      const cap = lang === 'en' ? fig.captionEn : fig.captionIt;
      const isLatex = item.format === 'latex';
      const folder = item.latexPdf.split('/').slice(0, -1).join('/');
      const ghUrl = window.SiteViewer ? window.SiteViewer.latexTreeUrl(folder) : 'https://github.com/NicoFava/Latex';
      const secondaryLabel = isLatex
        ? t('projects.texSource', 'Sorgente .tex ↗')
        : t('pdf.folder', 'Cartella GitHub ↗');
      const figLabel = item.figures.length > 1
        ? `FIG. ${item.id} · ${item.figures.length} ${lang === 'en' ? 'previews' : 'anteprime'}`
        : `FIG. ${item.id} · ${t('teaching.exams.zoomPage', 'Ingrandisci pagina')}`;

      return `
        <div class="lab-row${isOpen ? ' open' : ''}" data-exam-id="${item.id}">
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
            <button type="button" class="lab-preview-btn" data-exam-zoom="${item.id}" aria-label="${title} — ${t('teaching.exams.zoomPage', 'Ingrandisci pagina')}">
              <img src="${fig.src}" alt="${cap}" loading="lazy" decoding="async">
              <div class="lab-preview-cap">${figLabel}</div>
            </button>
            <div class="lab-panel-details">
              <p class="lab-panel-summary">${summary}</p>
              <div class="lab-panel-meta">
                ${item.tags.map(tag => `<span class="project-tech-tag">${tag}</span>`).join('')}
              </div>
              <div class="project-actions" style="border-top:none;padding-top:0.25rem;margin-top:0;">
                <button type="button" class="btn-doc" data-latex-pdf="${item.latexPdf}" data-pdf-title="${title}" data-source-type="${item.sourceType || 'folder'}">
                  ${DOC_ICON}
                  <span>${t('teaching.labs.openPdf', 'Apri PDF nel sito')} (${item.size})</span>
                </button>
                <a href="${ghUrl}" target="_blank" rel="noopener noreferrer" class="btn-doc btn-doc-secondary">
                  ${secondaryLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ==================== 03. LAB REPORTS ==================== */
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
        <button type="button" class="filter-pill${activeLabCat === f.id ? ' active' : ''}" data-cat="${f.id}" aria-pressed="${activeLabCat === f.id}">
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
    const q = labSearchQuery.trim().toLowerCase();

    const filtered = LAB_REPORTS.filter(item => {
      if (activeLabCat !== 'all' && item.cat !== activeLabCat) return false;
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
                <button type="button" class="btn-doc" data-latex-pdf="${item.latexPdf}" data-pdf-title="${title}" data-source-type="tex">
                  ${DOC_ICON}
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

  /* ==================== EVENT LISTENERS ==================== */
  if (notesFilters) {
    notesFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-note-filter]');
      if (!btn) return;
      activeNoteFilter = btn.getAttribute('data-note-filter');
      renderNotes();
    });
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

  if (examsContainer) {
    examsContainer.addEventListener('click', function (e) {
      const zoomBtn = e.target.closest('[data-exam-zoom]');
      if (zoomBtn && window.SiteViewer) {
        const item = SOLVED_EXAMS.find(x => x.id === zoomBtn.getAttribute('data-exam-zoom'));
        if (!item || !item.figures) return;
        const lang = getLang();
        window.SiteViewer.openFigures({
          title: lang === 'en' ? item.titleEn : item.titleIt,
          figures: item.figures.map(f => ({
            src: f.src,
            captionIt: f.captionIt,
            captionEn: f.captionEn
          })),
          index: 0,
          triggerEl: zoomBtn
        });
        return;
      }

      const hdr = e.target.closest('.lab-row-header');
      if (hdr) {
        const row = hdr.closest('.lab-row');
        const id = row.getAttribute('data-exam-id');
        openExamId = (openExamId === id) ? null : id;
        renderExams();
      }
    });
  }

  if (examsFilters) {
    examsFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-exam-filter]');
      if (!btn) return;
      activeExamFilter = btn.getAttribute('data-exam-filter');
      renderExams();
    });
  }

  if (examsSearch) {
    examsSearch.addEventListener('input', function () {
      examSearchQuery = this.value;
      renderExams();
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
      activeLabCat = btn.getAttribute('data-cat');
      renderLabs();
    });
  }

  if (labsSearch) {
    labsSearch.addEventListener('input', function () {
      labSearchQuery = this.value;
      renderLabs();
    });
  }

  function renderAll() {
    renderNotes();
    renderExams();
    renderLabs();
  }

  document.addEventListener('DOMContentLoaded', renderAll);
  window.addEventListener('langchange', renderAll);
})();
