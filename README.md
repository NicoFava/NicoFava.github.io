# NicoFava.github.io

Personal portfolio website of **Nicolò Favagrossa** (Particle & Astroparticle Physics @ UniMi · R&D) — built with pure HTML5, CSS3 & Vanilla JavaScript.

## 🔗 Live
[https://nicofava.github.io](https://nicofava.github.io)

## ✨ Features
- **Dark "Deep Cosmos" theme** with glassmorphism, top scroll progress indicator & custom typography (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Frame-rate independent Canvas animations** (60 / 120 / 144 / 240 Hz) for the cosmic particle background and `prefers-reduced-motion` accessibility support
- **Full IT / EN bilingual support** with automatic browser detection, persistent language preference, and dynamic `<title>` / `<meta>` updates
- **Dynamic GitHub projects showcase** with session caching, offline fallback, category filter pills (`Python`, `C++ / ROOT`, `With Slides`), and an integrated **PDF Presentation Viewer** (modal + new tab / download support for mobile)
- **Hidden Easter Egg Mini-Game (*Defend JUNO!*)** embedded inside the JUNO highlight card with local high-score persistence
- **Zero external runtime dependencies** — no frameworks, no bundlers, instant static deployment on GitHub Pages

## 📁 Structure
```text
├── index.html             # Home (Hero, About, Journey tabs, Skills, Featured Projects, Contact)
├── 404.html               # Custom bilingual 404 page for GitHub Pages
├── projects/index.html    # Full filterable project catalog & PDF presentation viewer
├── teaching/index.html    # Educational material section (Coming Soon)
├── blog/index.html        # Articles & physics notes section (Coming Soon)
├── css/
│   └── style.css          # Complete responsive design system
├── js/
│   ├── particles.js       # Delta-time Canvas particle network
│   ├── i18n.js            # Internationalization (IT / EN)
│   ├── projects.js        # GitHub API integration, filters & PDF modal
│   ├── game.js            # JUNO Cosmic Muon Defender mini-game
│   └── main.js            # Navigation, ARIA tabs, copy-email & scroll UI
└── assets/
    ├── img/               # Optimized profile photo, PNG favicons & Open Graph card
    └── docs/              # CV & scientific project presentations (PDF)
```

## 🚀 Roadmap
- **Blog**: Articles and technical notes on particle detectors, data analysis, C++/ROOT, Python, and laboratory work.
- **Teaching**: Structured notes, exercises, and study resources on Mathematics and Physics.
