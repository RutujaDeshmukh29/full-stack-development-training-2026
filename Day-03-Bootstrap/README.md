<div align="center">

# 🅱️ Day 03 — Bootstrap & Responsive Portfolio

**Full Stack Development Training 2026 • 11 December 2026**

![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From Bootstrap CDN setup, containers, rows, columns, and responsive breakpoints to building responsive portfolio and interactive web projects.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💻 Session Examples](./examples) •
[🧪 Exercises](./exercises) •
[🖼️ Images](./images)

</div>

---

## 📖 Overview

Day 03 introduced **Bootstrap** and rapid **responsive web design**. Building on Day 01's HTML5 structure and Day 02's CSS3 foundations, the session covered why frameworks like Bootstrap accelerate responsive layout development, how to set up Bootstrap via CDN or local download, how the 12-column grid system works with containers, rows, columns, and breakpoints, and how to assemble a responsive portfolio.

Inside `exercises/`, Day 03 also includes two full project builds:
- **[CyberAware](./exercises/CyberAware)** — Interactive cybersecurity awareness platform (**Live:** [cyber-aware-gold.vercel.app](https://cyber-aware-gold.vercel.app/))
- **[Portfolio 2.0](./exercises/portfolio%202.0)** — Responsive AI Engineer personal portfolio built with **Bootstrap 5.3.3** & Bootstrap Icons

---

## 📂 Folder Structure

```text
Day-03-Bootstrap/
├── README.md                              ← You are here
├── notes.md                               ← Detailed Day 03 Bootstrap notes & cheat sheet
├── images/                                ← Shared Day 03 banner & profile images
│   ├── home_banner.png
│   └── profile.png
├── examples/                              ← Live code practiced during the session
│   ├── index.html                         ← Bootstrap navbar, drawer, banner, About & Skills page
│   └── styles.css                         ← Custom dark-purple theme styles for the session page
└── exercises/                             ← Day 03 projects & responsive builds
    ├── CyberAware/                        ← Interactive Cybersecurity Awareness Platform
    │   ├── index.html                     ← 8 semantic sections + threat modal
    │   ├── README.md                      ← Standalone project docs (live Vercel link included)
    │   ├── css/                           ← style.css, animations.css, responsive.css
    │   └── js/                            ← main.js, simulation.js, quiz.js
    └── portfolio 2.0/                     ← Responsive Portfolio 2.0 (Bootstrap 5.3.3)
        ├── index.html                     ← Full responsive portfolio (Hero, About, Stack, Projects, etc.)
        ├── css/styles.css                 ← Dark sky-blue & silver theme customization
        ├── js/main.js                     ← Interactive UI & animations
        └── assets/                        ← Profile photo, icon, resume PDFs & certificates
```

---

## 🎯 Topics Covered

1. **Bootstrap Introduction:** What Bootstrap is, mobile-first philosophy, and prebuilt utility/component classes
2. **Bootstrap Setup:** Using Bootstrap via **CDN** (`<link>` + `<script>`) vs. **downloading compiled CSS/JS** locally
3. **Bootstrap Responsive Grid System:** How the **12-column** Flexbox-powered grid adapts layouts across screens
4. **Containers, Rows & Columns:** `.container`, `.container-fluid`, `.container-{breakpoint}`, `.row`, `.col`, `.col-{n}`, `.col-{breakpoint}-{n}`, and `g-*` gutters
5. **Responsive Breakpoints:** `xs` (`<576px`), `sm` (`≥576px`), `md` (`≥768px`), `lg` (`≥992px`), `xl` (`≥1200px`), and `xxl` (`≥1400px`)
6. **Responsive Portfolio:** Building a multi-section personal portfolio with responsive navbar, hero banner, about grid, skills, projects, and contact sections

---

## 💻 Session Examples (`examples/`)

| File | Description | Key Concepts Practiced | Link |
|---|---|---|---|
| `index.html` | **Rutuja Deshmukh — Bootstrap Session Page** — responsive navbar with mobile drawer, search bar, hero banner (`home_banner.png`), two-column About Me section (`profile.png`), and Skills list | Bootstrap CDN (`bootstrap@6.0.0-alpha.2`), `.navbar`, `.container-fluid`, `d-flex`, `justify-content-between`, `<dialog class="drawer">`, responsive sections | [examples/index.html](./examples/index.html) |
| `styles.css` | **Custom Purple Theme** — dark background, responsive hero sizing, `.about-grid` two-column layout, circular `.profile-image`, and `@media (max-width: 576px)` stacking | CSS custom properties, `clamp()`, Grid layout, mobile media query | [examples/styles.css](./examples/styles.css) |

---

## 🧪 Exercises & Projects (`exercises/`)

### 1. Portfolio 2.0 (Bootstrap 5.3.3) — [exercises/portfolio 2.0/index.html](./exercises/portfolio%202.0/index.html)
A responsive dark-theme **AI Engineer Portfolio** powered by **Bootstrap 5.3.3** (`data-bs-theme="dark"`), **Bootstrap Icons (`1.11.3`)**, custom [css/styles.css](./exercises/portfolio%202.0/css/styles.css), and [js/main.js](./exercises/portfolio%202.0/js/main.js).

- **Responsive Capsule Navbar:** Uses `.navbar`, `.navbar-expand-lg`, `.navbar-toggler`, and `.collapse.navbar-collapse`.
- **Sections Included:** Hero (`#hero`), About (`#about`), Tech Stack (`#stack`), Projects (`#projects`), AI Systems Architecture (`#architecture`), Experience (`#experience`), Certifications (`#certifications`), Achievements (`#achievements`), and Contact (`#contact`), plus downloadable Resume & Tech Profile PDFs inside [`assets/`](./exercises/portfolio%202.0/assets).

### 2. CyberAware (Interactive Cybersecurity Awareness Platform)
- **Live Website:** [https://cyber-aware-gold.vercel.app/](https://cyber-aware-gold.vercel.app/)
- **Local Files:** [exercises/CyberAware/index.html](./exercises/CyberAware/index.html) • [exercises/CyberAware/README.md](./exercises/CyberAware/README.md)
- **Highlights:** Cursor-reactive neural mesh, 3D wireframe globe, threat briefing modal, 5-stage attack kill chain, URL dissection guide, client-side Password Entropy Lab, interactive Phishing Forensics Simulator, and 5-question Cybersecurity Quiz.

---

## 🔗 Useful Links & References

| Resource | Link |
|---|---|
| **CyberAware Live Demo (Vercel)** | [https://cyber-aware-gold.vercel.app/](https://cyber-aware-gold.vercel.app/) |
| **Bootstrap Official Website** | [https://getbootstrap.com/](https://getbootstrap.com/) |
| **Bootstrap 5.3 Documentation** | [https://getbootstrap.com/docs/5.3/getting-started/introduction/](https://getbootstrap.com/docs/5.3/getting-started/introduction/) |
| **Bootstrap Grid System Docs** | [https://getbootstrap.com/docs/5.3/layout/grid/](https://getbootstrap.com/docs/5.3/layout/grid/) |
| **Bootstrap Breakpoints Docs** | [https://getbootstrap.com/docs/5.3/layout/breakpoints/](https://getbootstrap.com/docs/5.3/layout/breakpoints/) |
| **Bootstrap Icons** | [https://icons.getbootstrap.com/](https://icons.getbootstrap.com/) |
| **jsDelivr Bootstrap CDN** | [https://www.jsdelivr.com/package/npm/bootstrap](https://www.jsdelivr.com/package/npm/bootstrap) |

---

## ⚡ How to Run

1. Open any `index.html` inside `examples/`, `exercises/CyberAware/`, or `exercises/portfolio 2.0/` directly in a browser, **or**
2. Right-click the `index.html` file in VS Code and select **Open with Live Server**.

---

## ✅ Day 03 Checklist

- [x] Learned Bootstrap fundamentals, CDN setup, and local setup options
- [x] Practiced Bootstrap navbar, utility classes, and responsive sections (`examples/`)
- [x] Built a responsive Bootstrap 5.3.3 portfolio (`exercises/portfolio 2.0/`)
- [x] Built and deployed the CyberAware interactive awareness platform (`exercises/CyberAware/`)
- [x] Documented Day 03 overview (`README.md`) and study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 02 — CSS3](../Day-02-CSS3/README.md) • [Repository Home](../README.md) • 📝 [Day 03 Notes](./notes.md) • ➡️ Next: Day 04 — Core Java

</div>
