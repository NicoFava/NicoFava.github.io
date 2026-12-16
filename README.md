# NicoFava.github.io

Personal portfolio and academic archive of **Nicolò Favagrossa** (Particle & Astroparticle Physics @ UniMi · R&D) — built with pure HTML5, CSS3 & Vanilla JavaScript.

## Live
[https://nicofava.github.io](https://nicofava.github.io)

## Features
- **"Lab Instrument" (Dark) + "Editorial Paper" (Light) dual theme** with persistent `localStorage` switch, millimeter coordinate grid, scientific typography (`IBM Plex Sans`, `IBM Plex Mono`, `Instrument Serif`), and clean monoline SVG icons
- **Interactive JUNO Detector Event Display (`js/detector.js`)** in the Hero with simulated cosmic muon tracks, curved secondary trajectories, PMT hit flashes, and live telemetry
- **11 Scientific Projects (`projects/`)** with 26 optimized real physics plots (`assets/img/previews/projects/`), an interactive **Figure Lightbox** multi-plot gallery, category filters, and in-site PDF access (presentations, thesis, and reports)
- **Teaching, Course Notes & Lab Reports Hub (`teaching/`)** powered directly by [`NicoFava/Latex`](https://github.com/NicoFava/Latex) — 3 LaTeX course notes/problem sets (with professor credits, figure galleries & expandable syllabi), 10 expandable lab reports with experimental plot previews and instant search, plus a private tutoring section
- **Unified In-Site PDF Viewer (`js/viewer.js`)** supporting local PDFs, live CORS Blob streaming from `NicoFava/Latex` (zero file duplication), and a **bilingual IT/EN CV modal** with inline language switcher
- **Full IT / EN bilingual support (`js/i18n.js`)** with automatic browser detection, persistent preference, and dynamic `<title>` / `<meta>` updates
- **Zero runtime dependencies** — no frameworks, no bundlers, instant static deployment on GitHub Pages

## Structure
```text
├── index.html                  # Home (Hero + Event Display, About, Journey, Skills, Featured Projects, Teaching Teaser, Contact)
├── 404.html                    # Custom bilingual 404 page
├── projects/index.html         # 11-project filterable catalog with plot previews, lightbox & PDFs
├── teaching/index.html         # Course notes, 10 expandable lab reports & private tutoring
├── blog/index.html             # Notes & articles page (in preparation)
├── css/
│   └── style.css               # Dual-theme Lab Instrument / Editorial Paper design system
├── js/
│   ├── i18n.js                 # Internationalization (IT / EN)
│   ├── viewer.js               # Unified in-site PDF modal (local + NicoFava/Latex + CV IT/EN) & Figure Lightbox
│   ├── detector.js             # Interactive JUNO cosmic muon Event Display canvas
│   ├── projects.js             # 11-project catalog, GitHub star hydration & category filters
│   ├── teaching.js             # 3 course notes & 10 expandable lab reports with search/filters
│   └── main.js                 # Theme toggle, navigation, ARIA tabs, copy-email & scroll UI
└── assets/
    ├── img/
    │   ├── previews/           # EXIF-free optimized plots & diagrams for Projects & Teaching
    │   └── ...                 # Profile photo, PNG favicons & Open Graph card
    └── docs/                   # Bilingual CVs (IT/EN) & local presentation PDFs
```
