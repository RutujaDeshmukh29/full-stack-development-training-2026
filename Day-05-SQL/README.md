<div align="center">

# 🗄️ Day 05 — SQL & Relational Databases (SQLite)

**Full Stack Development Training 2026 • 13 December 2026**

![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=for-the-badge&logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From creating normalized tables with Primary & Foreign Keys and altering schemas to filtering, aggregate analytics, and `INNER` / `LEFT` / `RIGHT` joins.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💾 Database](./database/practice.db) •
[📜 SQL Queries](./queries) •
[🗄️ Mini-Project — PlacePulse SQL](./mini-project) •
[🌐 Live Demo](https://placepulse-eight.vercel.app/)

</div>

---

## 📖 Overview

Day 05 introduced **SQL and Relational Database Management** using **SQLite (`3.50.4`)**. The session covered designing linked tables with `PRIMARY KEY` and `FOREIGN KEY` constraints, modifying existing structures with `ALTER TABLE`, inserting and querying records, filtering with comparison operators (`=`, `>`, `<`), sorting (`ORDER BY ASC / DESC`), summarizing data with aggregate functions (`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`), and combining tables with `INNER JOIN`, `LEFT JOIN`, and `RIGHT JOIN`.

---

## 📂 Folder Structure

```text
Day-05-SQL/
├── README.md                                  ← You are here (ER diagrams, workflow & guide)
├── notes.md                                   ← Detailed SQL & SQLite study notes
├── database/
│   └── practice.db                            ← SQLite database storing all Day 05 tables
├── queries/
│   ├── 01_create_tables.sql                   ← Session practice (Student1, Student_Marks, DEPARTMENT, EMPLOYEE)
│   ├── 02_learners_schema_and_data.sql        ← Task Part 1 (DDL + DML): 3 linked tables, ALTER & INSERT
│   └── 03_learners_queries_and_joins.sql      ← Task Part 2 (DQL): WHERE, ORDER BY, Aggregates & JOINs
└── mini-project/                              ← Day 05 Mini-Project (PlacePulse SQL)
    ├── README.md                              ← Standalone ER diagram, schema & Vercel deployment guide
    ├── index.html                             ← Browser SQLite 3 WASM Workbench UI
    ├── styles.css                             ← Obsidian Black & Luminous Emerald rim-lit glass styling
    ├── app.js                                 ← sql.js live query runner, KPIs, chart & CSV export
    ├── schema.sql                             ← 3-table Placement schema (Departments, Students, Applications)
    ├── queries.sql                            ← 10 analytical & constraint-testing queries
    └── database/placement.db                  ← Pre-built SQLite 3 binary database
```

---

## 🔗 How the Tables Are Connected (ER Diagrams)

### 1. Learners–Courses–Enrollments Task (3-Table Many-to-Many Model)

A single **Learner** can enroll in many **Courses**, and a single **Course** can have many **Learners**. Because relational databases cannot store lists inside one cell cleanly, we connect `Learners` and `Courses` through a third **junction (child) table** called `Enrollments`:

- **`Learners`** holds unique learner profiles identified by **`learner_id` (`PRIMARY KEY`)**.
- **`Courses`** holds the course catalog identified by **`course_id` (`PRIMARY KEY`)**.
- **`Enrollments`** connects them using two **`FOREIGN KEY`** columns:
  - `Enrollments.learner_id` → references `Learners(learner_id)`
  - `Enrollments.course_id` → references `Courses(course_id)`

```mermaid
erDiagram
    LEARNERS {
        int learner_id PK
        string full_name
        string city
        string email
        string phone
    }
    COURSES {
        int course_id PK
        string course_name
        string category
        real course_fee
    }
    ENROLLMENTS {
        int enrollment_id PK
        int learner_id FK
        int course_id FK
        real fee_paid
        real marks
        string enrolled_date
    }

    LEARNERS ||--o{ ENROLLMENTS : "enrolls in"
    COURSES ||--o{ ENROLLMENTS : "contains"
```

#### Why Leaving Unmatched Rows Matters for Joins
- **Learner `5` (`Sneha Sharma`)** has **0 rows** in `Enrollments` → appears as `NULL` when running `Learners LEFT JOIN Enrollments`.
- **Course `105` (`Generative AI & RAG`)** has **0 rows** in `Enrollments` → appears as `NULL` when running `Enrollments RIGHT JOIN Courses`.
- `INNER JOIN` returns **only** the 6 matched enrollment rows.

---

### 2. Session Practice Tables (`01_create_tables.sql`)

The earlier session script inside `01_create_tables.sql` demonstrates two **1-to-Many** relationships:

```mermaid
erDiagram
    STUDENT1 {
        int roll_no PK
        string name
        int age
        string gender
        real percentage
    }
    STUDENT_MARKS {
        int marks_id PK
        int roll_no FK
        string subject
        real marks
    }
    DEPARTMENT {
        int dept_id PK
        string dept_name
        string location
    }
    EMPLOYEE {
        int emp_id PK
        string emp_name
        int dept_id FK
    }

    STUDENT1 ||--o{ STUDENT_MARKS : "scores"
    DEPARTMENT ||--o{ EMPLOYEE : "employs"
```

---

## ⚙️ Query Implementation Workflow

Both new SQL scripts execute sequentially in a clean **DDL → DML → DQL** pipeline:

```mermaid
flowchart TD
    A["1. Enable Foreign Keys (PRAGMA foreign_keys = ON)"] --> B["2. CREATE Parent Tables (Learners, Courses)"]
    B --> C["3. ALTER Learners (ADD COLUMN phone & RENAME COLUMN)"]
    C --> D["4. CREATE Child Table (Enrollments with FKs)"]
    D --> E["5. INSERT Sample Data (5 Learners, 5 Courses, 6 Enrollments)"]
    E --> F["6. SELECT + WHERE (=, >, <) + ORDER BY (ASC / DESC)"]
    F --> G["7. Aggregates (COUNT, SUM, AVG, MAX, MIN) + GROUP BY"]
    G --> H["8. Joins (INNER JOIN, LEFT JOIN, RIGHT JOIN)"]
```

### Step-by-Step Breakdown
1. **Parent Tables First:** `Learners` and `Courses` must be created before `Enrollments`, because `Enrollments` references their primary keys.
2. **Schema Alterations (`02_learners_schema_and_data.sql`):**
   - `ALTER TABLE Learners ADD COLUMN phone TEXT;` adds the phone column.
   - `ALTER TABLE Learners RENAME COLUMN learner_name TO full_name;` renames the column before inserting records.
3. **Referential Integrity:** Because `PRAGMA foreign_keys = ON;` is enabled, SQLite prevents inserting an enrollment with a non-existent `learner_id` or `course_id`.
4. **Querying & Analytics (`03_learners_queries_and_joins.sql`):**
   - Filters with `WHERE` (`city = 'Nashik'`, `course_fee > 3500`, `marks < 90`).
   - Sorts with `ORDER BY course_fee ASC` and `ORDER BY marks DESC`.
   - Computes metrics (`6` enrollments, `25000.0` total fees collected, `88.33` average marks, `94.5` max marks, `79.0` min marks).
   - Combines all 3 tables via chained `INNER JOIN`, plus `LEFT JOIN` and `RIGHT JOIN` comparisons.

---

## 📜 SQL Scripts Summary (`queries/`)

| File | Category | What It Covers | Link |
|---|---|---|---|
| `01_create_tables.sql` | Session Practice | `Student1`, `Student_Marks`, `DEPARTMENT`, `EMPLOYEE`, `INNER JOIN`, `UPDATE` & `ALTER` snippets | [01_create_tables.sql](./queries/01_create_tables.sql) |
| `02_learners_schema_and_data.sql` | Task Part 1 (DDL + DML) | Creates `Learners`, `Courses`, `Enrollments`; adds & renames columns; inserts sample data | [02_learners_schema_and_data.sql](./queries/02_learners_schema_and_data.sql) |
| `03_learners_queries_and_joins.sql` | Task Part 2 (DQL) | `SELECT`, `WHERE` (`=`, `>`, `<`), `ORDER BY ASC/DESC`, `COUNT/SUM/AVG/MAX/MIN`, `INNER/LEFT/RIGHT JOIN` | [03_learners_queries_and_joins.sql](./queries/03_learners_queries_and_joins.sql) |

---

## 🗄️ Mini-Project (`mini-project/`)

### PlacePulse SQL — Campus Placement & Course Analytics Workbench — [mini-project/README.md](./mini-project/README.md)

- **🌐 Live Demo (Vercel):** [https://placepulse-eight.vercel.app/](https://placepulse-eight.vercel.app/)
- **3-Table Relational Schema:** `Departments` (`PK`, `UNIQUE`) → `Students` (`FK`, `CHECK cgpa 0–10`) → `Applications` (`FK`, `CHECK`, composite `UNIQUE(student_id, company_name, role)`).
- **10 Practical SQL Queries:** Dept-wise averages, placement rates, 3-table recruiter `INNER JOIN` report, unapplied gap detection (`LEFT JOIN ... IS NULL`), high-CGPA unselected pool (`HAVING`), funnel share, and live constraint-protection tests.
- **Browser SQLite 3 WASM Workbench:** Interactive web UI ([index.html](./mini-project/index.html)) running real SQLite queries client-side in WebAssembly.

---

## ⚡ How to Run

### Option 1: VS Code SQLite Extension
1. Install the **SQLite** extension (by *alexcvzz*) or **SQLite Viewer** in VS Code.
2. Open [02_learners_schema_and_data.sql](./queries/02_learners_schema_and_data.sql), select [`database/practice.db`](./database/practice.db), and run the query.
3. Open [03_learners_queries_and_joins.sql](./queries/03_learners_queries_and_joins.sql) and run individual queries or the full file.

### Option 2: Python `sqlite3` CLI One-Liner (PowerShell)
```powershell
python -c "import sqlite3; c=sqlite3.connect('Day-05-SQL/database/practice.db'); print(c.execute('SELECT Learners.full_name, Courses.course_name, Enrollments.marks FROM Enrollments INNER JOIN Learners ON Enrollments.learner_id = Learners.learner_id INNER JOIN Courses ON Enrollments.course_id = Courses.course_id').fetchall())"
```

---

## 🔗 Useful Links & References

| Resource | Link |
|---|---|
| **SQLite Official Documentation** | [https://www.sqlite.org/docs.html](https://www.sqlite.org/docs.html) |
| **SQLite `ALTER TABLE` Docs** | [https://www.sqlite.org/lang_altertable.html](https://www.sqlite.org/lang_altertable.html) |
| **SQLite `SELECT` & `JOIN` Syntax** | [https://www.sqlite.org/lang_select.html](https://www.sqlite.org/lang_select.html) |
| **W3Schools — SQL Tutorial** | [https://www.w3schools.com/sql/](https://www.w3schools.com/sql/) |
| **SQLBolt — Interactive SQL Practice** | [https://sqlbolt.com/](https://sqlbolt.com/) |

---

## ✅ Day 05 Checklist

- [x] Practiced `CREATE TABLE`, constraints, `INSERT`, `UPDATE`, and `INNER JOIN` (`01_create_tables.sql`)
- [x] Designed 3 connected tables (`Learners`, `Courses`, `Enrollments`) with Primary & Foreign Keys (`02_learners_schema_and_data.sql`)
- [x] Applied `ALTER TABLE` (`ADD COLUMN` and `RENAME COLUMN`)
- [x] Implemented `WHERE` (`=`, `>`, `<`), `ORDER BY ASC/DESC`, Aggregates (`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`), and `INNER / LEFT / RIGHT JOIN` (`03_learners_queries_and_joins.sql`)
- [x] Built **PlacePulse SQL** mini-project with 3-table placement schema, 10 analytical queries & Browser SQLite WASM Workbench (`mini-project/`)
- [x] Documented Day 05 ER diagrams, workflow (`README.md`) and study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 04 — JavaScript & DOM](../Day-04-Core-Java/README.md) • [Repository Home](../README.md) • 📝 [Day 05 Notes](./notes.md) • ➡️ Next: Day 06 — Java / Spring Boot

</div>
