# NicoFava.github.io

[![Live Site](https://img.shields.io/badge/Live-nicofava.github.io-38bdf8?style=flat-square&logo=githubpages&logoColor=white)](https://nicofava.github.io)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20Vanilla%20JS-1e242e?style=flat-square)](https://nicofava.github.io)
[![Languages](https://img.shields.io/badge/i18n-IT%20%7C%20EN-e59a38?style=flat-square)](https://nicofava.github.io)
[![LaTeX Archive](https://img.shields.io/badge/Archive-NicoFava%2FLatex-262d38?style=flat-square&logo=latex&logoColor=white)](https://github.com/NicoFava/Latex)

<p align="center">
  <a href="https://nicofava.github.io">
    <img src="assets/img/og-preview.png" alt="Nicolò Favagrossa — Particle Physics & R&D Portfolio Preview" width="100%">
  </a>
</p>

Personal portfolio, research showcase, and academic LaTeX archive of **Nicolò Favagrossa** — Master's student in **Particle & Astroparticle Physics** at *Università degli Studi di Milano (UniMi)* and R&D Specialist. Built as a fast, zero-dependency static site deployed on GitHub Pages.

---

## Sections & Highlights

- **Home ([`nicofava.github.io`](https://nicofava.github.io))**
  - **Dual Theme**: *Lab Instrument* (Dark default — anthracite millimeter grid, Cherenkov cyan `#38bdf8` & amber `#e59a38`) + *Editorial Paper* (Light toggle in navbar, persisted in `localStorage`).
  - **Interactive JUNO Event Display (`js/detector.js`)**: Canvas simulation of the JUNO Central Detector with cosmic muon tracks, curved secondary particles, PMT hit flashes, click-to-trigger events, and live telemetry.
  - **Featured Projects**: *IceCube Neutrino Point-Source Analysis*, *Higgs Production Analysis (ATLAS)*, and *JUNO Cosmic Muon Flux Analysis (BSc Thesis)*.
  - **Bilingual CV Modal (IT / EN)**: Open, switch language inline, or download directly from the Hero.
- **Projects Catalog ([`/projects/`](https://nicofava.github.io/projects/))**
  - **11 scientific & computational projects** (JUNO, IceCube, ATLAS Higgs & W±Zjj VBS, Pierre Auger, Geant4 Landau, Sr-90 Silicon Landau, EMCalo, SiTracker, Compton Monte Carlo) with **26 EXIF-free real physics plots**, category filters, live GitHub star counts (cached in `sessionStorage`), multi-figure **Lightbox**, and in-site PDF presentations.
- **Teaching & LaTeX Archive ([`/teaching/`](https://nicofava.github.io/teaching/))**
  - Directly powered by [`NicoFava/Latex`](https://github.com/NicoFava/Latex) via live CORS Blob streaming inside the site's PDF modal (zero file duplication).
  - **3 Course Notes & Problem Sets** (*Istituzioni di Fisica Nucleare e Subnucleare* — Prof. Andreazza, *Interazioni Elettrodeboli* — Prof. Francesco Ragusa, *Esercizi svolti*) with figure galleries and expandable syllabi.
  - **10 Expandable Lab Reports** with experimental plot previews, category filters, and live search, plus a **Private Tutoring** section for Mathematics & Physics.
- **Full IT / EN Support (`js/i18n.js`)**: Browser-language detection, persistent switcher, and synchronized page `<title>` / `<meta>` tags.

---

## Repository Structure

```text
├── index.html                  # Home (Hero + JUNO Event Display, About, Journey, Skills, Featured, Teaching Teaser, Contact)
├── 404.html                    # Custom bilingual 404 page
├── projects/index.html         # 11-project filterable catalog with 26 plot previews, Figure Lightbox & PDFs
├── teaching/index.html         # 3 LaTeX course notes, 10 expandable lab reports & private tutoring
├── blog/index.html             # Notes & articles page (in preparation)
├── css/
│   └── style.css               # Dual-theme Lab Instrument / Editorial Paper design system
├── js/
│   ├── i18n.js                 # Bilingual IT / EN dictionary & DOM updater
│   ├── viewer.js               # Unified in-site PDF viewer (local + NicoFava/Latex + CV IT/EN) & Figure Lightbox
│   ├── detector.js             # Interactive JUNO Central Detector Event Display canvas
│   ├── projects.js             # 11-project catalog, GitHub star cache & filters
│   ├── teaching.js             # Course notes & 10 lab reports with search/filters
│   └── main.js                 # Theme toggle, ARIA tabs, smooth navigation, copy-email & scroll UI
└── assets/
    ├── img/
    │   ├── previews/           # EXIF-free optimized plots & diagrams for Projects (26) & Teaching (13)
    │   ├── og-preview.png      # Open Graph / social preview card (1200×630, center-safe for mobile crops)
    │   └── ...                 # Profile photo & PNG favicons
    └── docs/                   # Bilingual CVs (IT / EN) & local presentation PDFs
```

---

## Local Preview

No build step or dependencies required — serve the root directory with any static HTTP server:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).
