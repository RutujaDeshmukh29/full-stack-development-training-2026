<div align="center">

# 🧩 AI Engineer &amp; Full-Stack Reference Bento Hub

**Day 02 Mini-Project — Pure HTML5 &amp; CSS3 (Zero JavaScript)**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-rutuja--bento--hub.vercel.app-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://rutuja-bento-hub.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Zero JS](https://img.shields.io/badge/JavaScript-0%20Lines-38BDF8?style=for-the-badge)

*A developer knowledge base and AI Engineering reference hub built inside a responsive Bento Grid—featuring live pure-CSS theme switching, tabbed prompt playbooks, visual Box Model &amp; Specificity diagrams, REST API cheat sheets, and category filtering with zero JavaScript.*

[🌐 Live Website](https://rutuja-bento-hub.vercel.app/) •
[🚀 Open Local](./index.html) •
[🎨 Stylesheet](./styles.css) •
[⬅️ Back to Day 02](../README.md)

</div>

---

## 📖 What Makes This Informative &amp; Stand Out

Instead of static cards, every tile in this Bento Grid serves as an interactive or visual engineering cheat sheet:

1. **Production Agentic RAG &amp; Full-Stack Flow (`span-2`):** Visual 5-stage pipeline (`Client UI` → `API Gateway` → `Agent Graph` → `Hybrid Search` → `Cited Output`).
2. **Visual CSS Box Model &amp; Specificity Ladder:** Color-coded nested layers (`Margin → Border → Padding → Content`) paired with selector specificity weights (`1000` → `100` → `10` → `1`).
3. **Pure-CSS Tabbed Prompt Playbook (`span-2`):** Switch between 4 structured engineering prompts (*Architecture Audit*, *RAG Grounding*, *SQL &amp; Schema Review*, *Clean Refactor*) using pure CSS `:checked ~` radio tabs.
4. **Expandable RAG &amp; Agent Deep Dives:** Native HTML5 `<details>`/`<summary>` accordions covering *Naive vs. Agentic RAG*, *Chunking &amp; Overlap Rules*, and the *RAG Evaluation Triad*.
5. **Flexbox vs. CSS Grid Decision Matrix:** Quick layout guide + `repeat(auto-fit, minmax(260px, 1fr))` snippet.
6. **HTTP Methods &amp; Status Codes Table (`span-2`):** Structured `<table>` comparing `GET`, `POST`, `PUT/PATCH`, and `DELETE`, idempotency, and common status codes.
7. **Developer Security Hygiene Checklist:** Practical reminders for `.env` safety, `rel="noopener noreferrer"`, XSS-safe DOM updates, and parameterized SQL.
8. **9-Day Training Progress &amp; Engineering Bookmarks:** Interactive roadmap badges plus direct links to MDN, CSS-Tricks, FastAPI, LangGraph, and roadmap.sh.

---

## 🎯 Advanced CSS3 Techniques Used (Zero JS)

| Feature | CSS3 Implementation |
|---|---|
| **Live 3-Theme Switcher** | Top-level `<input type="radio">` (`#theme-violet`, `#theme-cyan`, `#theme-emerald`) overriding `:root` CSS variables via `:checked ~ .app-shell` |
| **Pure-CSS Category Filtering** | `#filter-ai:checked ~ .bento-grid .bento-card:not(.cat-ai) { display: none; }` |
| **Pure-CSS Prompt Tabs** | `#ptab-N:checked ~ .prompt-panels .prompt-panel[data-tab="N"] { display: block; }` |
| **Bento Grid Layout** | `grid-template-columns: repeat(3, minmax(0, 1fr))`, `grid-auto-flow: dense`, and `.span-2` (`grid-column: span 2`) |
| **Fluid Typography** | `clamp()` on hero title, descriptions, and card headings |
| **Responsive Breakpoints** | `@media (max-width: 960px)` (2-column tablet) and `@media (max-width: 640px)` (1-column mobile), plus `prefers-reduced-motion` |

---

## 📂 Folder Structure

```text
mini-project/
├── index.html        # Semantic HTML5 knowledge modules, table, accordions & radio states
├── styles.css        # Complete CSS3 themes, Bento Grid, Box Model visual & breakpoints
├── logo.png          # Profile logo (self-contained for standalone deployment)
└── README.md         # Standalone documentation for this mini-project
```

---

## 🚀 Live Demo &amp; How to Run

- **Live Website (Vercel):** [https://rutuja-bento-hub.vercel.app/](https://rutuja-bento-hub.vercel.app/)

1. Open [index.html](./index.html) in VS Code with **Live Server** (or double-click in any browser).
2. **Great 15-second LinkedIn demo flow:**
   - Switch between **Violet / Cyan / Emerald** themes in the top header.
   - Click the **Filter View** pills and **Prompt Playbook Tabs (1–4)** to prove it's interactive with **0 lines of JavaScript**.
   - Resize the browser window from **3 columns** → **2 columns** → **1 column** to show responsive CSS Grid.

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI &amp; Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
