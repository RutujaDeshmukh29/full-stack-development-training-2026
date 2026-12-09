<div align="center">

# 🌐 Day 01 — HTML5 Basics

**Full Stack Development Training 2026 • 9 December 2026**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From the first `<!DOCTYPE html>` skeleton to semantic layouts, advanced forms, tables, multimedia, and interactive HTML5 attributes.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💻 Session Examples](./examples) •
[🧪 Exercise](./exercises) •
[🚀 Mini-Project](./mini-project-day-1/Mission%20Control%20%26%20Bio-Telemetry%20Hub)

</div>

---

## 📖 Overview

Day 01 marks the foundation of the **Full Stack Development Training** at **MET Bhujbal Knowledge City** (Department of AI & DS). The session covered core **HTML5** building blocks—how browsers structure web pages using elements, attributes, links, lists, tables, multimedia, forms, and semantic layout tags.

Alongside the live session examples, Day 01 includes an **HTML Portfolio Wireframe exercise** and a **bonus Day 01 mini-project** exploring native HTML5 attributes and interactive elements.

---

## 📂 Folder Structure

```text
Day-01-HTML-Basics/
├── README.md                                  ← You are here
├── notes.md                                   ← Detailed HTML5 notes & quick reference
├── examples/                                  ← Live code practiced during the session
│   ├── index.html                             ← Complete HTML tags & advanced form practice page
│   ├── forms.html                             ← Standalone Student Registration Form
│   └── main.html                              ← HTML5 tags, media (<audio>, <video>, <iframe>) & UI elements
├── exercises/                                 ← Instructor-assigned exercise
│   └── index.html                             ← Semantic HTML Portfolio Wireframe ("Frontend Developer")
└── mini-project-day-1/                        ← Bonus Day 01 interactive showcase
    └── Mission Control & Bio-Telemetry Hub/
        ├── index.html                         ← Sci-fi dashboard showcasing native HTML5 attributes
        └── mission_control_hub_readme.md      ← Mini-project documentation
```

---

## 🎯 Topics Covered

- **HTML5 Document Structure:** `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>`
- **Text & Typography:** Headings `<h1>`–`<h6>`, `<p>`, `<br>`, `<hr>`, `<strong>`, `<em>`, `<mark>`, `<b>`, `<i>`, `<u>`, `<small>`, `<sub>`, `<sup>`, `<blockquote>`, `<pre>`, `<code>`, `<abbr>`
- **Links & Navigation:** Internal `#section` anchors, external links (`target="_blank"`, `rel="noopener noreferrer"`), and `mailto:` links
- **Lists:** Unordered (`<ul>`), ordered (`<ol>`), and description lists (`<dl>`, `<dt>`, `<dd>`)
- **Images & Media:** `<img>` (`src`, `alt`, `width`, `height`), `<audio>`, `<video>`, `<source>`, and `<iframe>` embeds
- **Tables:** `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th scope="col">`, `<td>`, `colspan`, `rowspan`
- **Forms & Validation:** `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>` types (`text`, `email`, `password`, `tel`, `number`, `date`, `datetime-local`, `month`, `time`, `search`, `url`, `color`, `range`, `file`, `radio`, `checkbox`, `hidden`), `<select>`, `<optgroup>`, `<datalist>`, `<textarea>`, `<button>`, and native attributes (`required`, `minlength`, `maxlength`, `pattern`, `min`, `max`, `step`, `autocomplete`, `readonly`, `disabled`)
- **Semantic Layout:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<address>`, `<time>`
- **Interactive & Modern HTML5:** `<details>`, `<summary>`, `<progress>`, `<meter>`, `<output>`, `<dialog>`, `contenteditable`, `spellcheck`, `dir="auto"`, and custom `data-*` attributes

---

## 💻 Session Examples (`examples/`)

Code written and practiced during the Day 01 training session:

| File | Description | Key Elements Practiced | Link |
|---|---|---|---|
| `index.html` | **My HTML Tags Practice Page** — multi-section personal practice page combining text formatting, profile image, links, all 3 list types, course details table, and an Advanced Student Registration Form | `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<h1>`–`<h6>`, `<ul>`/`<ol>`/`<dl>`, `<table>`, `<fieldset>`, `<datalist>`, `<optgroup>`, `pattern`, `minlength`, `accept` | [examples/index.html](./examples/index.html) |
| `forms.html` | **Student Registration Form** — focused form layout grouped into Personal Information, Date and Time, and Other Details | `<form>`, `<fieldset>`, `<legend>`, `date`, `datetime-local`, `month`, `time`, `search`, `tel`, `range`, `color`, `file`, `hidden`, `<select>`, `<textarea>` | [examples/forms.html](./examples/forms.html) |
| `main.html` | **HTML Tags Example** — full HTML5 feature showcase including embedded media and interactive elements with minimal CSS table borders | `<aside>`, `<audio>`, `<video>`, `<iframe>` (YouTube), `<blockquote>`, `<pre>`, `<code>`, `<details>`/`<summary>`, `<progress>`, `<meter>` | [examples/main.html](./examples/main.html) |

> **Note on media paths:** `examples/index.html` and `examples/main.html` reference sample media files (`profile.png`, `assets/audio (2).mp3`, `assets/Multi-Agent System demo video.mp4`), which are stored in the repository's root [`assets/`](../assets) folder.

---

## 🧪 Exercise (`exercises/`)

### Semantic HTML Portfolio Wireframe — [exercises/index.html](./exercises/index.html)

**Objective:** Build a complete personal portfolio page following a clean wireframe layout using semantic HTML5 structure and minimal layout CSS.

**Implemented Sections:**
1. **Header & Navigation:** Brand logo (inline SVG data URI) + name alongside a `<nav aria-label="Main navigation">` bar linking to Home, Projects, Articles, and Contact.
2. **Hero Section:** Centered title (`Frontend Developer`) and subtitle.
3. **Three-Column Info Grid:**
   - **Projects:** Bordered list of project links (`HTML Only Portfolio`, `Calculator`, `Quiz App`, `Countdown Timer`, `Product Upcoming Page`).
   - **Work Experience:** Two stacked boxes (`roadmap.sh` and `OpenSource Work`) with external links (`target="_blank" rel="noopener noreferrer"`).
   - **Education:** Academic summary using `<abbr title="Cumulative Grade Point Average">CGPA</abbr>` and a list of core CS/AI courses.
4. **Reviews from Teachers:** Three testimonial cards built semantically with `<figure>`, `<blockquote>`, and `<figcaption>`.
5. **Skills Table:** Semantic `<table>` with `<caption>`, `<th scope="col">`, and `<meter>` skill level bars.
6. **Articles:** Two `<article>` cards with `<time datetime="2026-12-09">` and inline `<code>` snippets.
7. **Contact Form & Footer:** Accessible `<form>` inside `<fieldset>`/`<legend>`, plus a `<footer>` with `<address>` links.

---

## 🚀 Mini-Project (`mini-project-day-1/`)

### Mission Control & Bio-Telemetry Hub

Located in [`mini-project-day-1/Mission Control & Bio-Telemetry Hub/`](./mini-project-day-1/Mission%20Control%20%26%20Bio-Telemetry%20Hub), this Day 01 capstone showcase brings together advanced HTML5 form validation, native UI components, and semantic structure inside a dark-mode sci-fi Bento dashboard:

- **Live HTML Attribute Inspector:** Toggle *"Inspect HTML Attributes"* in the header to display pill badges showing the exact HTML5 tags and attributes used on each component.
- **Native Constraint Validation:** Zero-JS `:valid` / `:invalid` visual feedback using `required`, `pattern`, `minlength`, `maxlength`, `readonly`, `disabled`, and `novalidate`.
- **Native Gauges & Accordions:** Live `<meter>` (with `low`, `high`, `optimum`), `<progress>`, `<input type="range">` + `<output>`, and `<details>`/`<summary>` logs.
- **Interactive HTML5 APIs:** `<dialog>` modal (`showModal()` + `<form method="dialog">`), `contenteditable="true"` scratchpad persisted to `localStorage`, `data-*` attribute filtering, and `<audio>` with a Web Audio API sonar ping.

See [`mission_control_hub_readme.md`](./mini-project-day-1/Mission%20Control%20%26%20Bio-Telemetry%20Hub/mission_control_hub_readme.md) and [`index.html`](./mini-project-day-1/Mission%20Control%20%26%20Bio-Telemetry%20Hub/index.html) for full details.

---

## ⚡ How to Run

1. Open any `.html` file inside `examples/`, `exercises/`, or `mini-project-day-1/` directly in a browser (Chrome, Edge, Firefox), **or**
2. In VS Code, right-click any `.html` file and select **Open with Live Server** for automatic reload on save.

---

## ✅ Day 01 Checklist

- [x] Practiced basic document skeleton, headings, formatting, lists, links, images, tables, media, and forms (`examples/`)
- [x] Completed the Semantic HTML Portfolio Wireframe exercise (`exercises/index.html`)
- [x] Built the Day 01 HTML5 attribute showcase mini-project (`mini-project-day-1/`)
- [x] Documented Day 01 overview (`README.md`) and study notes (`notes.md`)

---

<div align="center">

⬅️ [Repository Home](../README.md) • 📝 [Day 01 Notes](./notes.md) • ➡️ Next: Day 02 — CSS3

</div>
