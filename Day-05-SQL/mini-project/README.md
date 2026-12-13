<div align="center">

# 🗄️ PlacePulse SQL — Campus Placement & Analytics Workbench

**Day 05 Mini-Project • SQLite 3 (WebAssembly) + HTML5 + CSS3 + Vanilla JS**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-PlacePulse%20SQL-22C55E?style=for-the-badge&logo=vercel&logoColor=white)](https://placepulse-eight.vercel.app/)
![SQLite](https://img.shields.io/badge/SQLite%203-WASM%20Live-0284C7?style=for-the-badge&logo=sqlite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

*A relational Campus Placement & Course Analytics database featuring a normalized **3-table SQLite schema** (`Departments`, `Students`, `Applications`), **10 practical analytical & constraint-testing SQL queries**, a Mermaid ER diagram, and an interactive browser-based **SQLite 3 WASM Console** deployed live on Vercel.*

[🌐 Live Website](https://placepulse-eight.vercel.app/) •
[🚀 Open Local](./index.html) •
[📜 Schema SQL](./schema.sql) •
[🔍 10 Analytical Queries](./queries.sql) •
[💾 SQLite DB](./database/placement.db) •
[⬅️ Back to Day 05](../README.md)

</div>

---

## 🌐 Live Deployment

- **Live Workbench (Vercel):** [https://placepulse-eight.vercel.app/](https://placepulse-eight.vercel.app/)

---

## 📖 Overview & Why It Stands Out

Instead of stopping at static `.sql` scripts on GitHub, **PlacePulse SQL** packages a real relational database alongside an interactive **in-browser SQLite 3 WebAssembly (`sql.js`) Workbench**:

- **Real SQLite Execution in the Browser:** Runs genuine `PRAGMA foreign_keys = ON`, `JOIN`, `GROUP BY`, `HAVING`, `CHECK`, `UNIQUE`, `INSERT`, `UPDATE`, and `DELETE` queries client-side with zero backend server.
- **Interactive ER Schema Explorer:** Click any of the 3 relational table cards (`Departments`, `Students`, `Applications`) to inspect live rows immediately.
- **Live Placement Analytics:** KPI cards (`Total Students`, `Placement Rate`, `Highest / Avg Package`, `Unapplied Students`) and the **Placed vs Students by Dept** chart dynamically recalculate from live SQLite queries.
- **Constraint Protection Showcase:** Includes one-click tests and a Quick Insert form demonstrating SQLite blocking invalid CGPA values (`CHECK`), orphan foreign keys (`FOREIGN KEY`), and duplicate applications (`UNIQUE(student_id, company_name, role)`).

---

## 🔗 Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    DEPARTMENTS {
        int dept_id PK
        string dept_name UK
        string dept_code UK
        string hod_name
        string building
    }
    STUDENTS {
        int student_id PK
        string full_name
        string email UK
        real cgpa "CHECK 0.0 - 10.0"
        int graduation_year
        int dept_id FK
    }
    APPLICATIONS {
        int app_id PK
        int student_id FK
        string company_name "UQ composite"
        string role "UQ composite"
        real package_lpa "CHECK >= 0"
        string status "Applied | Shortlisted | Selected | Rejected"
        string applied_date
    }

    DEPARTMENTS ||--o{ STUDENTS : "enrolls (ON DELETE RESTRICT)"
    STUDENTS ||--o{ APPLICATIONS : "submits (ON DELETE CASCADE)"
```

---

## 🔍 10 Analytical & Constraint Queries (`queries.sql`)

| # | Query Focus | SQL Concepts Demonstrated |
|---|---|---|
| **Q1** | Dept-Wise Student Count & Avg CGPA | `LEFT JOIN`, `GROUP BY`, `COUNT`, `AVG`, `MAX`, `COALESCE` |
| **Q2** | Department Placement & Max Package | Multi-table `LEFT JOIN`, `COUNT(DISTINCT CASE WHEN ...)`, `MAX` |
| **Q3** | Full 3-Table Recruiter Offer Report | 3-table `INNER JOIN`, multi-column `ORDER BY` |
| **Q4** | Top 5 Selected Offers Leaderboard | `WHERE status = 'Selected'`, `ORDER BY DESC`, `LIMIT 5` |
| **Q5** | Unapplied Students (Gap Detection) | `LEFT JOIN ... WHERE a.app_id IS NULL` |
| **Q6** | High-CGPA Unselected Talent Pool | `GROUP BY`, `HAVING cgpa >= 8.0 AND SUM(...) = 0` |
| **Q7** | Company Hiring & Average Package | `GROUP BY company_name`, `SUM`, `AVG`, `MAX` |
| **Q8** | Application Status Funnel Share (%) | Scalar subquery `(SELECT COUNT(*) ...)`, percentage calculation |
| **Q9** | Duplicate Application Block Test | Composite `UNIQUE (student_id, company_name, role)` error demo |
| **Q10** | CHECK & FOREIGN KEY Integrity Test | `CHECK (cgpa >= 0.0 AND cgpa <= 10.0)` and `FOREIGN KEY` guard demo |

---

## 📂 Folder Structure

```text
mini-project/
├── index.html             # Obsidian-Emerald SQL Workbench UI, hero strip, ER map & 10 presets
├── styles.css             # Obsidian Black & Luminous Emerald rim-lit glass UI + responsive layout
├── app.js                 # sql.js WASM initialization, live KPI/chart SQL queries & CSV export
├── schema.sql             # Standalone 3-table DDL + seed data for SQLite 3 CLI
├── queries.sql            # All 10 analytical & constraint queries
├── database/
│   └── placement.db       # Pre-built SQLite 3 database binary
└── README.md              # Standalone project documentation
```

---

## 🚀 Running Locally & Deploying on Vercel

### 1. Run in Browser (Recommended)
> **Note:** WebAssembly (`.wasm`) requires an HTTP origin rather than `file://`.
- Right-click [index.html](./index.html) in VS Code → **Open with Live Server** (or run `python -m http.server 5500` inside `Day-05-SQL/mini-project`).

### 2. Run in SQLite CLI / Python
```bash
sqlite3 database/placement.db < schema.sql
sqlite3 database/placement.db < queries.sql
```

### 3. Deploy on Vercel
All HTML/CSS/JS paths (`./styles.css`, `./app.js`) are self-contained inside `Day-05-SQL/mini-project/`:
1. Push the repository to GitHub.
2. On **Vercel**, set **Root Directory** to `Day-05-SQL/mini-project` (Framework Preset: **Other**).
3. Click **Deploy** — the live SQLite 3 engine runs completely inside each visitor's browser.

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
