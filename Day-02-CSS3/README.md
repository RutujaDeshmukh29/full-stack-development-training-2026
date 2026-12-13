<div align="center">

# 🎨 Day 02 — CSS3 & Responsive Web Designing

**Full Stack Development Training 2026 • 10 December 2026**

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From inline, internal, and external stylesheets to selectors, specificity, the box model, Flexbox, Grid, and responsive layouts.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💻 Session Examples](./examples) •
[🧪 Exercise](./exercises) •
[🚀 Mini-Project](./mini-project) •
[🖼️ Images](./images)

</div>

---

## 📖 Overview

Day 02 focused on **CSS3 & Responsive Web Designing**. Building on Day 01's HTML5 structure, the session covered how CSS styles web pages—covering ways to apply CSS, selectors, cascade and specificity, inheritance, color systems, typography and CSS units, the box model, Flexbox, CSS Grid, and responsive media queries.

All live practicals are organized inside `examples/` (`task1`, `task2`, `task3`), shared media assets live in `images/`, the instructor-assigned **Student Learning Hub (LearnHub.)** exercise is in `exercises/`, and the Day 02 capstone **AI Engineer & Full-Stack Bento Hub** is in `mini-project/` ([Live on Vercel](https://rutuja-bento-hub.vercel.app/)).

---

## 📂 Folder Structure

```text
Day-02-CSS3/
├── README.md                        ← You are here
├── notes.md                         ← Detailed Day 02 notes, class tasks & reference tables
├── images/                          ← Shared Day 02 image assets
│   ├── logo.png                     ← Profile photo logo used in task2 & task3
│   └── home_banner.png              ← Personal info banner used in task2 & task3
├── examples/                        ← Code practiced during the session
│   ├── task1/
│   │   ├── index.html               ← Styled portfolio wireframe (inline, internal & external CSS)
│   │   ├── style.css                ← External stylesheet (Flexbox, Grid, media query)
│   │   └── sample.html              ← CSS specificity demo (element vs class vs ID)
│   ├── task2/
│   │   ├── index.html               ← Simple navbar (logo), home banner, and About section
│   │   └── style.css                ← Flexbox navbar, banner sizing, and responsive About layout
│   └── task3/
│       ├── index.html               ← Responsive personal profile website (logo + banner + sections)
│       └── styles.css               ← Complete dark-purple responsive stylesheet
├── exercises/                       ← Instructor-assigned Day 02 exercise
│   ├── index.html                   ← Student Learning Hub (LearnHub.) with schedule table & registration
│   └── styles.css                   ← Clean layout CSS matching reference design with blue footer
└── mini-project/                    ← Day 02 standalone Bento Grid mini-project (zero JS)
    ├── index.html                   ← AI Engineer & Full-Stack Bento Hub
    ├── styles.css                   ← Pure-CSS themes, tabs, filters, Box Model & responsive Grid
    ├── logo.png                     ← Self-contained profile logo for Vercel deployment
    └── README.md                    ← Standalone mini-project documentation
```

---

## 🎯 Topics Covered

1. **Types of CSS:** Inline, Internal (`<style>`), and External (`<link rel="stylesheet">`)
2. **CSS Selectors:** Element, Class (`.`), ID (`#`), Universal (`*`), Grouping (`,`), Descendant, and `:hover` pseudo-class
3. **Class Task (`class` vs `id`):** Differences, uniqueness rules, and why `class` is preferred for styling
4. **CSS Cascade & Specificity:** Inline styles → ID → Class / Attribute / Pseudo-class → Element
5. **CSS Inheritance:** Which properties inherit from parent to child and which do not
6. **CSS Colors:** Named colors, HEX, RGB / RGBA, HSL / HSLA, and CSS custom properties
7. **Typography & CSS Units:** Font stacks, Google Fonts, text properties, `px`, `%`, `em`, `rem`, `vw`, `vh`, `fr`
8. **CSS Box Model:** Content, padding, border, margin, and `box-sizing: border-box`
9. **CSS Display, Flexbox & Grid:** 1D Flexbox layouts vs. 2D CSS Grid layouts
10. **Important Flexbox Properties & Responsive Design:** Container/item alignment and `@media` queries

---

## 💻 Session Examples (`examples/`)

| Folder | Description | Key Concepts Practiced | Files |
|---|---|---|---|
| **task1** | **Portfolio Wireframe Styling & Specificity Demo** — applies inline, internal, and external CSS to the Day 01 wireframe layout, plus a standalone specificity test (`p` vs `.text` vs `#message`) | Inline/internal/external CSS, CSS specificity, Google Fonts, Flexbox header, 3-column CSS Grid, `@media (max-width: 800px)` | [index.html](./examples/task1/index.html) • [style.css](./examples/task1/style.css) • [sample.html](./examples/task1/sample.html) |
| **task2** | **Logo, Banner & About Page** — simple navbar with circular profile logo, full-width banner, and a two-column About section | `box-sizing: border-box`, Flexbox navbar & `.about` alignment, circular `border-radius: 50%`, `object-fit: cover`, mobile stacking | [index.html](./examples/task2/index.html) • [style.css](./examples/task2/style.css) |
| **task3** | **Responsive Personal Profile Website** — full responsive multi-section profile page showcasing profile logo, info banner, academic details, pillars, skills, and contact links | CSS variables (`:root`), sticky header, pure-CSS mobile hamburger menu, responsive CSS Grid & Flexbox, `clamp()`, breakpoints (`960px`, `768px`, `560px`) | [index.html](./examples/task3/index.html) • [styles.css](./examples/task3/styles.css) |

---

## 🧪 Exercise (`exercises/`)

### Student Learning Hub (`LearnHub.`) — [exercises/index.html](./exercises/index.html) & [exercises/styles.css](./exercises/styles.css)

**Objective:** Design a clean webpage based on the instructor's reference layout featuring a top navigation bar, a course schedule table in the middle covering the 9-day training track, a student registration section, and a structured multi-column footer.

**Implemented Sections:**
- **Header & Navbar:** `LearnHub.` brand mark on the left, `Home`, `About`, `Courses`, `Schedule`, and `Contact` links in the center, and a `Join Now` CTA button on the right.
- **Course Overview & Tracks:** Hero banner for **Full Stack Development Training 2026**, About section, and three track boxes (`Frontend`, `Java Full Stack`, `MEAN & MERN`).
- **Training Schedule Table:** Lists **Day 01 through Day 09** (Dates, Topics, and What It Covers) aligned with the root [README.md](../README.md) schedule.
- **Student Registration Form:** Name, email, track selection dropdown, and `Submit Registration` button.
- **Blue 3-Column Footer:** `LearnHub.` summary and tagline, `Quick Links`, `Contact Information`, and copyright notice.

---

## 🚀 Mini-Project (`mini-project/`)

### AI Engineer & Full-Stack Reference Bento Hub

- **Live Website (Vercel):** [https://rutuja-bento-hub.vercel.app/](https://rutuja-bento-hub.vercel.app/)
- **Local Files:** [mini-project/index.html](./mini-project/index.html) • [mini-project/styles.css](./mini-project/styles.css) • [mini-project/README.md](./mini-project/README.md)

**Highlights (100% HTML5 & CSS3 — Zero JavaScript):**
- Live **3-theme switcher** (Violet, Cyan, Emerald) and **category filters** using `:checked ~` CSS selectors.
- **9 Reference Modules:** Agentic RAG pipeline flow, visual CSS Box Model & specificity weights, pure-CSS 4-tab Prompt Engineering Playbook, native `<details>` RAG deep-dives, Flexbox vs. Grid matrix, HTTP/REST status table, security checklist, and 9-day roadmap.
- **Responsive Bento Grid:** 3 columns (desktop) → 2 columns (tablet `≤960px`) → 1 column (mobile `≤640px`).

---

## ⚡ How to Run

1. Open any `index.html` or `sample.html` inside `examples/task1/`, `examples/task2/`, `examples/task3/`, or `exercises/` directly in a browser, **or**
2. Right-click the HTML file in VS Code and select **Open with Live Server**.

---

## ✅ Day 02 Checklist

- [x] Practiced inline, internal, and external CSS plus specificity (`examples/task1/`)
- [x] Built and aligned the logo, banner, and About section page (`examples/task2/`)
- [x] Built a responsive personal profile website (`examples/task3/`)
- [x] Completed the Student Learning Hub (`LearnHub.`) exercise with schedule table and blue footer (`exercises/`)
- [x] Built and deployed the AI Engineer & Full-Stack Bento Hub mini-project ([Live Demo](https://rutuja-bento-hub.vercel.app/))
- [x] Documented Day 02 overview (`README.md`) and study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 01 — HTML5 Basics](../Day-01-HTML-Basics/README.md) • [Repository Home](../README.md) • 📝 [Day 02 Notes](./notes.md) • ➡️ Next: [Day 03 — Bootstrap](../Day-03-Bootstrap/README.md)

</div>
