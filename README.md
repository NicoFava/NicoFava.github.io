# NicoFava.github.io

Personal portfolio, research showcase, and academic LaTeX archive of **Nicolò Favagrossa** — Master's student in **Particle & Astroparticle Physics** at *Università degli Studi di Milano (UniMi)* and R&D Specialist. Built with pure HTML5, CSS3 & Vanilla JavaScript and deployed on GitHub Pages.

**Live:** [https://nicofava.github.io](https://nicofava.github.io)

## Sections & Highlights

- **Home (`/`)**: Dual theme (*Lab Instrument* Dark + *Editorial Paper* Light toggle in navbar), interactive JUNO Central Detector Event Display (`js/detector.js`), bio & experience tabs, featured projects (*IceCube*, *Higgs Production*, *JUNO BSc Thesis*), and bilingual **CV viewer (IT / EN)**.
- **Projects (`/projects/`)**: 11 scientific & computational projects (JUNO, IceCube, ATLAS Higgs & W±Zjj VBS, Pierre Auger, Geant4 Landau, Sr-90 Silicon Landau, EMCalo, SiTracker, Compton Monte Carlo) with 26 real physics plots, category filters, cached GitHub stars, multi-figure **Lightbox**, and in-site PDF presentations.
- **Teaching (`/teaching/`)**: Powered directly by [`NicoFava/Latex`](https://github.com/NicoFava/Latex) via live CORS Blob PDF streaming (zero file duplication) — 3 LaTeX course notes/problem sets (*Fisica Nucleare e Subnucleare* — Prof. Andreazza, *Interazioni Elettrodeboli* — Prof. Francesco Ragusa, *Esercizi svolti*), 10 expandable lab reports with plot previews and live search, plus private tutoring in Mathematics & Physics.
- **Bilingual (IT / EN)**: Automatic language detection, persistent toggle (`js/i18n.js`), and dynamic `<title>` / `<meta>` updates.

## Repository Structure

```text
├── index.html                  # Home (Hero + Event Display, About, Journey, Skills, Featured, Teaching Teaser, Contact)
├── 404.html                    # Custom bilingual 404 page
├── projects/index.html         # 11-project filterable catalog with plot previews, Figure Lightbox & PDFs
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
    │   └── ...                 # Profile photo, PNG favicons & minimal Open Graph card
    └── docs/                   # Bilingual CVs (IT / EN) & local presentation PDFs
```

## Local Preview

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).
