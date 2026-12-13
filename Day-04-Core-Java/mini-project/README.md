<div align="center">

# ⚡ PrepTrack Pro — Developer Study &amp; Goal Tracker

**Day 04 Capstone Mini-Project — HTML5, CSS3 &amp; Vanilla JavaScript**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

*An enhanced client-side study &amp; coding workspace featuring full CRUD with inline modal editing, a live Category Hours breakdown chart, built-in Focus Timer, Dark/Light theme toggle, Table/Card dual views, JSON backup export/import, and `localStorage` persistence.*

[🚀 Open App](./index.html) •
[⚡ JavaScript Logic](./app.js) •
[🎨 Stylesheet](./styles.css) •
[⬅️ Back to Day 04](../README.md)

</div>

---

## 📖 Core Purpose &amp; Uses

**PrepTrack Pro** turns Day 04's JavaScript record-management workflow into a complete personal productivity dashboard for developers and students:

- **Full CRUD + Modal Editing:** Create, view, search, filter, sort, toggle completion status, **edit in a modal**, and delete study records with confirmation.
- **Live Analytics &amp; Weekly Goal Tracking:** Displays Total Topics, Completed Count, Hard Topics Mastered, Editable Weekly Hours Goal progress bar, Completion Rate (%), and a live **Hours by Category** horizontal bar chart (`DSA`, `Java & Backend`, `Frontend`, `SQL & DB`, `AI & ML`).
- **Built-in Focus Timer:** Track active study sessions and apply elapsed hours directly into the record form with one click.
- **Dual Views &amp; Theme Switcher:** Toggle seamlessly between **Table View** and **Card Grid View**, plus **Dark / Light** modes persisted in `localStorage`.
- **Portable Backup &amp; Sharing:** Export records to `.json`, restore from `.json` using `FileReader`, or copy a formatted progress summary to the clipboard for LinkedIn updates.

---

## 🎯 Concepts Combined Across Days 1–4

- **HTML5:** Semantic landmarks, accessible forms, modal dialog (`role="dialog"`), `aria-live` notifications.
- **CSS3:** Glassmorphism (`backdrop-filter`), CSS variables for Dark/Light themes, responsive Grid &amp; Flexbox layouts.
- **JavaScript &amp; DOM:** Modular parameterized functions, `.filter()`, `.some()`, `.map()`, `.reduce()`, `.sort()`, `.find()`, `.forEach()`, safe `.textContent` DOM rendering, `setInterval` timer, `FileReader` &amp; `Blob` JSON export/import, `navigator.clipboard`, and `localStorage`.

---

## 📂 Folder Structure

```text
mini-project/
├── index.html        # Enhanced dashboard layout + Edit Modal
├── styles.css        # Glassmorphic Dark/Light UI + dual-view styles
├── app.js            # Full CRUD, chart, timer, sort, export/import & storage
└── README.md         # Standalone documentation
```

---

## 🌐 Deploying on Vercel

All paths (`./styles.css`, `./app.js`) are self-contained inside `Day-04-Core-Java/mini-project/`:
1. Commit and push to GitHub.
2. In Vercel, set **Root Directory** to `Day-04-Core-Java/mini-project` (Framework Preset: **Other**).
3. Deploy — runs 100% statically in the browser with `localStorage` saving each visitor's data privately in their own browser.
