# 📝 Day 03 Notes — Bootstrap & Responsive Portfolio

> **Date:** 11 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** Bootstrap Introduction, CDN & Local Setup, Responsive 12-Column Grid System, Containers, Rows & Columns, Breakpoints & Responsive Portfolio

---

## 📑 Table of Contents

1. [Bootstrap Introduction](#1-bootstrap-introduction)
2. [Bootstrap Setup — CDN vs. Local Download](#2-bootstrap-setup--cdn-vs-local-download)
3. [Bootstrap Responsive Grid System](#3-bootstrap-responsive-grid-system)
4. [Containers, Rows & Columns](#4-containers-rows--columns)
5. [Responsive Breakpoints](#5-responsive-breakpoints)
6. [Building a Responsive Portfolio](#6-building-a-responsive-portfolio)
7. [Useful Links & References](#7-useful-links--references)
8. [Quick Revision Checklist](#8-quick-revision-checklist)

---

## 1. Bootstrap Introduction

**Bootstrap** is the most widely used open-source **CSS (and JavaScript) frontend framework** for building responsive, mobile-first websites quickly and consistently.

### Why Use Bootstrap?
- **Mobile-First Approach:** Styles target small mobile screens by default and scale upward for tablets, laptops, and desktops using media queries.
- **12-Column Responsive Grid:** Effortlessly create multi-column layouts without writing repetitive `@media` rules from scratch.
- **Prebuilt Components:** Ready-to-use responsive navbars, cards, buttons, modals, drawers, alerts, forms, and carousels.
- **Utility Classes:** Rapid spacing (`m-*`, `p-*`, `gap-*`), Flexbox (`d-flex`, `justify-content-between`, `align-items-center`), colors, borders, and typography classes directly in HTML.
- **Cross-Browser Consistency:** Includes CSS normalization (`Reboot`) so pages look consistent across Chrome, Edge, Firefox, and Safari.

---

## 2. Bootstrap Setup — CDN vs. Local Download

There are **two main ways** to add Bootstrap to a project:

### Method A: Bootstrap via CDN *(Fastest — Recommended for Learning & Quick Prototypes)*
Link Bootstrap's stylesheet inside `<head>` and its JavaScript bundle right before `</body>` (no files to download).

**Stable Bootstrap 5.3.3 CDN** (used in [`exercises/portfolio 2.0/index.html`](./exercises/portfolio%202.0/index.html)):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Page</title>

  <!-- 1. Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
        crossorigin="anonymous">

  <!-- 2. Optional Bootstrap Icons -->
  <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

  <!-- 3. Custom CSS (always load AFTER Bootstrap so custom rules can override defaults) -->
  <link rel="stylesheet" href="./css/styles.css">
</head>
<body>

  <!-- Page content -->

  <!-- 4. Bootstrap JS Bundle (includes Popper for dropdowns, tooltips, modals, collapse) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
          crossorigin="anonymous"></script>
</body>
</html>
```

> **Note from Session Example:** [`examples/index.html`](./examples/index.html) also demonstrates the preview `bootstrap@6.0.0-alpha.2` CDN (`md:navbar-expand`, `<dialog class="drawer">`), while `portfolio 2.0` uses production-stable `bootstrap@5.3.3`.

### Method B: Download Bootstrap Locally (Offline Use)
1. Download **Compiled CSS and JS** from [getbootstrap.com](https://getbootstrap.com/docs/5.3/getting-started/download/).
2. Extract `bootstrap.min.css` and `bootstrap.bundle.min.js` into your project folder (e.g., `css/` and `js/`).
3. Link them with relative paths:
   ```html
   <link rel="stylesheet" href="./css/bootstrap.min.css">
   <script src="./js/bootstrap.bundle.min.js"></script>
   ```
   *(Or install via `npm install bootstrap` in Node/React/Angular projects.)*

| Comparison | CDN Setup | Local Download |
|---|---|---|
| **Setup Speed** | Instant (2 tags) | Requires downloading & storing files |
| **Internet Required?** | Yes (first load) | **No** — works 100% offline |
| **Caching** | Shared CDN edge cache | Served from your own folder/server |

---

## 3. Bootstrap Responsive Grid System

Bootstrap's grid uses **Flexbox** under the hood and divides every row into **12 equal vertical columns**.

```text
|<---------------------------- 12 Columns ---------------------------->|
|  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | 10 | 11 | 12 |

Example splits that add up to 12:
├── 12                   → 1 full-width column   (.col-12)
├── 6  +  6              → 2 equal columns       (.col-6 + .col-6)
├── 4  +  4  +  4        → 3 equal columns       (.col-4 × 3)
├── 3  +  3  +  3  +  3  → 4 equal columns       (.col-3 × 4)
└── 4  +  8              → Sidebar + main area   (.col-4 + .col-8)
```

- **Why 12?** The number `12` divides cleanly by `1`, `2`, `3`, `4`, `6`, and `12`, making almost any layout ratio effortless.
- If column widths inside a `.row` exceed `12`, extra columns automatically wrap onto the next line.

---

## 4. Containers, Rows & Columns

Bootstrap's layout follows a strict three-layer hierarchy:

```text
Container  (.container / .container-fluid)
  └── Row  (.row)
        └── Columns  (.col / .col-md-6 / .col-lg-4)
              └── Your Content (cards, text, images, buttons)
```

### 1. Containers
Containers wrap your layout, apply horizontal padding, and center content on the screen:

| Class | Behavior |
|---|---|
| `.container` | Responsive **fixed `max-width`** that steps up at each breakpoint |
| `.container-fluid` | Always **`width: 100%`** across every screen size |
| `.container-{breakpoint}` | `100%` wide until that breakpoint (e.g., `.container-md` becomes fixed-width at `≥768px`) |

### 2. Rows (`.row`)
- Wraps columns in a horizontal flex container (`display: flex; flex-wrap: wrap;`).
- Controls spacing between columns using **gutter** classes:
  - `g-3`, `g-4` → horizontal + vertical gap
  - `gx-4` → horizontal gap only
  - `gy-3` → vertical gap only

### 3. Columns (`.col-*`)

```html
<div class="container my-5">
  <div class="row g-4">
    <!-- Full width on mobile (12), 2 per row on tablet (6), 3 per row on desktop (4) -->
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card p-3">Project 1</div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card p-3">Project 2</div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card p-3">Project 3</div>
    </div>
  </div>
</div>
```

| Pattern | Meaning |
|---|---|
| `.col` | Auto-shares equal width with sibling `.col` elements |
| `.col-6` | Always takes 6 of 12 columns (50%) on all screen sizes |
| `.col-md-4` | Full width (`100%`) below `768px`, and 4 columns (`33.3%`) at `768px` and above |
| `.row-cols-1 .row-cols-md-3` | Sets columns per row directly on the `.row` parent |

> **Golden Rule:** Place content *inside* `.col-*` elements, and make `.col-*` elements direct children of `.row`.

---

## 5. Responsive Breakpoints

Bootstrap 5 uses **6 default responsive breakpoints** based on `min-width` media queries:

| Breakpoint | Class Infix | Screen Width | `.container` Max-Width | Typical Device |
|---|---|---|---|---|
| **Extra small** | *(none)* | `< 576px` | `100%` | Portrait phones |
| **Small** | `sm` | `≥ 576px` | `540px` | Landscape phones |
| **Medium** | `md` | `≥ 768px` | `720px` | Tablets |
| **Large** | `lg` | `≥ 992px` | `960px` | Laptops / desktops |
| **Extra large** | `xl` | `≥ 1200px` | `1140px` | Desktop monitors |
| **Extra extra large** | `xxl` | `≥ 1400px` | `1320px` | Wide monitors |

### Responsive Prefix Examples Across Bootstrap
Breakpoints work not only on columns, but also on **display**, **flex**, **navbar**, and **spacing**:
- `.navbar-expand-lg` — Collapses nav links into a hamburger menu below `992px`, expands horizontally at `≥992px`.
- `.d-none .d-md-block` — Hidden on mobile, visible on tablets/desktops (`≥768px`).
- `.flex-column .flex-lg-row` — Stacked vertically on mobile/tablet, side-by-side row on large screens.
- `.text-center .text-lg-start` — Centered text on mobile, left-aligned on desktop.

---

## 6. Building a Responsive Portfolio

On Day 03, we applied Bootstrap and responsive CSS to build real portfolio layouts:

### Core Portfolio Sections & Bootstrap Patterns
1. **Responsive Navbar:**
   - Brand name/logo on the left, hamburger toggler on mobile (`.navbar-toggler` + `data-bs-toggle="collapse"` or `drawer`), and smooth anchor links (`#about`, `#stack`, `#projects`, `#contact`) on desktop.
2. **Hero Banner & Intro:**
   - Responsive banner/profile image (`img-fluid` or `max-width: 100%; height: auto`), headline, bio, and action buttons (e.g., Resume download + Connect CTA).
3. **About & Skills Grid:**
   - Two-column desktop layout (`.col-12 .col-lg-6` or CSS Grid) stacking automatically into a single column on small screens (`< 576px` / `< 768px`).
4. **Projects & Experience Cards:**
   - Multi-column card grid (`.row .g-4` with `.col-md-6 .col-lg-4`) displaying project summaries, tags, and live/GitHub links.
5. **Contact & Footer:**
   - Accessible contact links, social icon links (Bootstrap Icons like `<i class="bi bi-github">`), and responsive footer alignment.

### Implemented Day 03 Projects
- **[Session Bootstrap Example](./examples/index.html):** Responsive navbar + drawer, `home_banner.png`, `profile.png`, About Me two-column grid, and Skills list.
- **[Portfolio 2.0 (Bootstrap 5.3.3)](./exercises/portfolio%202.0/index.html):** Full dark-theme responsive portfolio with floating capsule navbar, Hero, About, Stack, Projects, AI Systems Architecture, Experience, Certifications, Achievements, Contact, and downloadable PDF resume.
- **[CyberAware Platform](./exercises/CyberAware/index.html):** Interactive cybersecurity awareness experience ([Live on Vercel](https://cyber-aware-gold.vercel.app/)).

---

## 7. Useful Links & References

- **CyberAware Live Demo (Vercel):** [https://cyber-aware-gold.vercel.app/](https://cyber-aware-gold.vercel.app/)
- **Bootstrap Official Website:** [https://getbootstrap.com/](https://getbootstrap.com/)
- **Bootstrap 5.3 Getting Started:** [https://getbootstrap.com/docs/5.3/getting-started/introduction/](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- **Bootstrap Grid System:** [https://getbootstrap.com/docs/5.3/layout/grid/](https://getbootstrap.com/docs/5.3/layout/grid/)
- **Bootstrap Containers:** [https://getbootstrap.com/docs/5.3/layout/containers/](https://getbootstrap.com/docs/5.3/layout/containers/)
- **Bootstrap Breakpoints:** [https://getbootstrap.com/docs/5.3/layout/breakpoints/](https://getbootstrap.com/docs/5.3/layout/breakpoints/)
- **Bootstrap Navbar Component:** [https://getbootstrap.com/docs/5.3/components/navbar/](https://getbootstrap.com/docs/5.3/components/navbar/)
- **Bootstrap Icons:** [https://icons.getbootstrap.com/](https://icons.getbootstrap.com/)
- **Bootstrap CDN (jsDelivr):** [https://www.jsdelivr.com/package/npm/bootstrap](https://www.jsdelivr.com/package/npm/bootstrap)

---

## 8. Quick Revision Checklist

- Always include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- Load **Bootstrap CSS first**, then your **custom `styles.css`**, and load `bootstrap.bundle.min.js` before `</body>`.
- Follow the layout hierarchy: **`.container` → `.row` → `.col-*`**.
- Design **mobile-first**: start with `col-12` (or base layout) and add `sm`, `md`, `lg`, `xl`, `xxl` overrides as screens get wider.
- Always test your portfolio across mobile (`<576px`), tablet (`768px`), and desktop (`≥992px`) breakpoints using browser DevTools.

---

[⬅️ Back to Day 03 README](./README.md) • [🏠 Training Home](../README.md)
