# 🚀 Mission Control & Bio-Telemetry Hub

An interactive, dark-mode sci-fi dashboard built with **HTML5, CSS3, and Vanilla JavaScript**. Designed as a hands-on training showcase, this single-page application demonstrates how native HTML5 attributes, semantic tags, and CSS pseudo-classes work together to create rich, responsive user interfaces with minimal JavaScript.

---

## ✨ Key Features

- **🔍 Live HTML Attribute Inspector:** Toggle the **"Inspect HTML Attributes"** button in the header to reveal floating pill badges over every UI widget, displaying the exact native HTML5 tags and attributes powering it.
- **🛡️ Zero-JS Form Constraint Validation:** Uses native HTML5 attributes (`required`, `pattern`, `minlength`, `maxlength`, `min`, `max`, `readonly`, `disabled`) paired with CSS `:valid` and `:invalid` pseudo-classes for real-time visual feedback.
- **📊 Self-Calibrating Native Gauges:** Demonstrates `<meter>` (with `low`, `high`, and `optimum` thresholds) and `<progress>` elements synced live with an `<input type="range">` slider and `<output>` display.
- **🎨 Dynamic HUD Theme Customizer:** Uses `<input type="color">` to update CSS custom properties (`--accent-color`) across the entire interface in real time.
- **🗂️ Data-Driven Telemetry Matrix:** Features a semantic `<table>` utilizing `<caption>`, `<th scope="col">`, `rowspan`, `colspan`, and custom `data-*` attributes (`data-status`, `data-latency`) filtered via JavaScript's `dataset` API.
- **📝 Persistent Field Scratchpad:** Turns a standard `<div>` into a live rich-text scratchpad using `contenteditable="true"`, `spellcheck="true"`, and `dir="auto"`, automatically saving notes to `localStorage`.
- **🪟 Native Modal & Acoustic Beacon:** Showcases the HTML5 `<dialog>` element (`showModal()`) and a procedural Web Audio API sonar ping attached to a native `<audio>` player.

---

## 🧩 HTML5 Attributes Covered

| Category | Elements & Attributes Used |
| :--- | :--- |
| **Form & Input Validation** | `required`, `pattern`, `minlength`, `maxlength`, `placeholder`, `autocomplete`, `readonly`, `disabled`, `novalidate` |
| **Specialized Inputs** | `type="email"`, `type="url"`, `type="tel"`, `type="date"`, `type="number"`, `type="range"`, `type="color"`, `type="file"`, `accept`, `step` |
| **Suggestions & Outputs** | `list`, `<datalist>`, `<option>`, `<output for="...">` |
| **Gauges & Accordions** | `<meter min max low high optimum value>`, `<progress value max>`, `<details open>`, `<summary>` |
| **Tables & Custom Data** | `<caption>`, `<th scope="col">`, `rowspan`, `colspan`, `data-status`, `data-latency`, `data-filter` |
| **Interactive & Media** | `<dialog>`, `<form method="dialog">`, `contenteditable="true"`, `spellcheck="true"`, `dir="auto"`, `<audio controls loop muted preload="metadata">`, `<time datetime="...">` |

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structure (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`) & native constraint validation.
- **CSS3 & Tailwind CSS (CDN):** Glassmorphism Bento-box grid layout, CSS variables, `@keyframes` animations, and `:valid` / `:invalid` state styling.
- **Vanilla JavaScript (ES6+):** DOM manipulation, `checkValidity()`, `FileReader` API, `localStorage`, `dataset` filtering, and Web Audio API synthesis.

---

## 🚀 Getting Started

1. **Download or Clone** the project files (`mission_control_hub.html` and `README.md`).
2. **Open in Browser:** Double-click `mission_control_hub.html` to launch it directly in Chrome, Edge, Firefox, or Safari—no build tools or local server required.
3. **Explore & Customize:**
   - Click **Inspect HTML Attributes** in the top navigation bar to study each component.
   - Change the **HUD Accent** color picker to test live CSS variable updates.
   - Open the file in **VS Code** to experiment with adding new `<datalist>` options, table rows, or validation patterns.

---

## 📄 License

Free to use, modify, and showcase in personal portfolios and web development training programs.