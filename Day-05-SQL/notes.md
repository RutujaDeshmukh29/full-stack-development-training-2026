# 📝 Day 05 Notes — SQL & Database Fundamentals

> **Date:** 13 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** Database Concepts, SQL Data Types, DDL/DML/DQL/DCL/TCL, PK/FK Relationships, Joins, `ALTER` & `RENAME`, DQL Clauses, Aggregates, Operators & Practice Solutions

---

## 📑 Table of Contents

1. [Database, Table, Row, Column & Key Concepts](#1-database-table-row-column--key-concepts)
2. [SQL Data Types (Numeric, String, Date/Time, Binary, JSON)](#2-sql-data-types-numeric-string-datetime-binary-json)
3. [SQL Commands — DDL, DML, DQL, DCL, TCL](#3-sql-commands--ddl-dml-dql-dcl-tcl)
4. [Primary Key & Foreign Key Relation and Execution](#4-primary-key--foreign-key-relation-and-execution)
5. [Join Concept & Types of JOIN](#5-join-concept--types-of-join)
6. [`ALTER TABLE` Clauses (`ADD`, `MODIFY`, `RENAME COLUMN`, `DROP`, `RENAME`)](#6-alter-table-clauses-add-modify-rename-column-drop-rename)
7. [`RENAME` DDL Command](#7-rename-ddl-command)
8. [Important DQL Clauses](#8-important-dql-clauses)
9. [Aggregate Functions](#9-aggregate-functions)
10. [SQL Operators](#10-sql-operators)
11. [Practice Question Solved (`Learners`, `Courses`, `Enrollments`)](#11-practice-question-solved-learners-courses-enrollments)
12. [Useful Links & Quick Revision Checklist](#12-useful-links--quick-revision-checklist)

---

## 1. Database, Table, Row, Column & Key Concepts

| Concept | Definition | Example |
|---|---|---|
| **Database** | Organized collection of structured data stored electronically | `practice.db` |
| **Table (Relation)** | Grid of rows and columns representing one entity | `Learners`, `Courses`, `Enrollments` |
| **Row (Record / Tuple)** | A single horizontal entry in a table | `(1, 'Rutuja Deshmukh', 'Nashik', ...)` |
| **Column (Field / Attribute)** | A vertical category defining one property of the entity | `full_name`, `city`, `course_fee` |
| **Primary Key (PK)** | Uniquely identifies each row; must be **unique** and **NOT NULL** | `learner_id`, `course_id` |
| **Foreign Key (FK)** | Column referencing a `PRIMARY KEY` in another table to link tables | `Enrollments.learner_id → Learners.learner_id` |
| **Unique Key** | Ensures all values in a column are distinct (allows `NULL` unless `NOT NULL`) | `email TEXT UNIQUE` |
| **Composite Key** | A primary key formed by combining two or more columns together | `(learner_id, course_id)` |

---

## 2. SQL Data Types (Numeric, String, Date/Time, Binary, JSON)

*(Syntax shown primarily for **MySQL**, alongside **SQLite** storage classes used in `practice.db`.)*

### 1. Numeric Data Types
| MySQL Type | SQLite Equivalent | Purpose / Example |
|---|---|---|
| `INT` / `INTEGER` | `INTEGER` | Whole numbers (`learner_id`, `age`) |
| `BIGINT` / `SMALLINT` | `INTEGER` | Very large or small whole numbers |
| `DECIMAL(p, s)` / `NUMERIC` | `REAL` | Exact fixed-point decimals like prices (`DECIMAL(10, 2)`) |
| `FLOAT` / `DOUBLE` | `REAL` | Approximate floating-point values (`percentage`, `marks`) |
| `BOOLEAN` | `INTEGER` (`0`/`1`) | True/False flags (`is_active`) |

### 2. String / Text Data Types
| MySQL Type | SQLite Equivalent | Purpose |
|---|---|---|
| `CHAR(n)` | `TEXT` | Fixed-length string (e.g., `CHAR(2)` for state code `'MH'`) |
| `VARCHAR(n)` | `TEXT` | Variable-length string up to `n` chars (e.g., `VARCHAR(100)`) |
| `TEXT` | `TEXT` | Long text blocks (descriptions, addresses) |

### 3. Date & Time Data Types
| MySQL Type | Format | Example |
|---|---|---|
| `DATE` | `YYYY-MM-DD` | `'2026-12-13'` |
| `TIME` | `HH:MM:SS` | `'14:30:00'` |
| `DATETIME` | `YYYY-MM-DD HH:MM:SS` | `'2026-12-13 14:30:00'` |
| `TIMESTAMP` | Auto-tracked UTC epoch/date | `DEFAULT CURRENT_TIMESTAMP` |
| `YEAR` | `YYYY` | `2026` |

*(In SQLite, dates/times are stored as `TEXT`, `REAL`, or `INTEGER` using ISO-8601 strings like `'2026-12-13'`.)*

### 4. Binary Data Types
| Type | Purpose |
|---|---|
| `BINARY(n)` / `VARBINARY(n)` | Fixed or variable raw byte strings (MySQL) |
| `BLOB` | Binary Large Object for images, PDFs, audio, or raw bytes |

### 5. JSON Data Type
- **MySQL:** Native `JSON` column type validates JSON automatically (`metadata JSON`) and supports `JSON_EXTRACT()`.
- **SQLite:** Stores JSON inside `TEXT` and queries it with built-in `json_extract()` / `->` operators.

---

## 3. SQL Commands — DDL, DML, DQL, DCL, TCL

```text
SQL Commands
├── DDL (Structure)    → CREATE, ALTER, DROP, TRUNCATE, RENAME
├── DML (Data Rows)    → INSERT, UPDATE, DELETE
├── DQL (Querying)     → SELECT
├── DCL (Permissions)  → GRANT, REVOKE
└── TCL (Transactions) → COMMIT, ROLLBACK, SAVEPOINT
```

| Category | Full Form | Commands | Example |
|---|---|---|---|
| **DDL** | Data Definition Language | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | `CREATE TABLE Learners (...);` |
| **DML** | Data Manipulation Language | `INSERT`, `UPDATE`, `DELETE` | `INSERT INTO Learners VALUES (...);` |
| **DQL** | Data Query Language | `SELECT` | `SELECT * FROM Learners;` |
| **DCL** | Data Control Language | `GRANT`, `REVOKE` | `GRANT SELECT ON Courses TO 'student';` |
| **TCL** | Transaction Control Language | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | `COMMIT;` / `ROLLBACK;` |

> **DDL vs. DML:** DDL changes the **table structure** (and auto-commits in MySQL); DML changes the **rows inside the table**.

---

## 4. Primary Key & Foreign Key Relation and Execution

Connecting tables via `PRIMARY KEY` and `FOREIGN KEY` enforces **referential integrity**—the database prevents orphan records pointing to non-existent parents.

```text
  Learners (Parent 1)             Enrollments (Child / Junction)             Courses (Parent 2)
┌─────────────────────┐         ┌────────────────────────────────┐         ┌──────────────────────┐
│ learner_id (PK) ◄───┼─────────┼─ learner_id (FK)               │         │ course_id (PK)       │
│ full_name           │         │ course_id (FK)  ───────────────┼────────►│ course_name          │
│ city                │         │ enrollment_id (PK)             │         │ category             │
│ email               │         │ fee_paid                       │         │ course_fee           │
│ phone               │         │ marks                          │         └──────────────────────┘
└─────────────────────┘         └────────────────────────────────┘
```

### Execution Rules
1. **Enable Foreign Keys in SQLite:** `PRAGMA foreign_keys = ON;`
2. **Create Parent Tables First:** `Learners` and `Courses` must exist before `Enrollments`.
3. **Insert Parent Rows First:** Insert a `learner_id` and `course_id` before referencing them in `Enrollments`.
4. **Drop Child Table First:** `DROP TABLE Enrollments;` before dropping `Learners` or `Courses`.

```sql
CREATE TABLE Enrollments (
    enrollment_id INTEGER PRIMARY KEY,
    learner_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    fee_paid REAL NOT NULL CHECK (fee_paid >= 0),
    marks REAL CHECK (marks >= 0 AND marks <= 100),
    FOREIGN KEY (learner_id) REFERENCES Learners(learner_id),
    FOREIGN KEY (course_id) REFERENCES Courses(course_id)
);
```

---

## 5. Join Concept & Types of JOIN

A **JOIN** combines rows from two or more tables based on a related column (`ON TableA.key = TableB.key`).

| Join Type | What It Returns | Unmatched Rows |
|---|---|---|
| **`INNER JOIN`** | Only rows with matching keys in **both** tables | Excluded |
| **`LEFT JOIN`** *(LEFT OUTER)* | **All** rows from the **left** table + matching right rows | Right columns are `NULL` |
| **`RIGHT JOIN`** *(RIGHT OUTER)* | **All** rows from the **right** table + matching left rows | Left columns are `NULL` |
| **`FULL OUTER JOIN`** | All rows from **both** tables (matched + unmatched) | `NULL` on whichever side has no match |
| **`CROSS JOIN`** | Cartesian product (every row of A paired with every row of B) | — |
| **`SELF JOIN`** | Joins a table to itself using aliases (`E1`, `E2`) | — |

```text
INNER JOIN:   Only (A ∩ B)       → Only matched enrollments
LEFT JOIN:    All A + (A ∩ B)    → All Learners, including Sneha Sharma (NULL enrollment)
RIGHT JOIN:   (A ∩ B) + All B    → All Courses, including Generative AI & RAG (NULL enrollment)
```

---

## 6. `ALTER TABLE` Clauses (`ADD`, `MODIFY`, `RENAME COLUMN`, `DROP`, `RENAME`)

`ALTER TABLE` changes the structure of an existing table without deleting it:

| Clause | Purpose | SQL Syntax |
|---|---|---|
| **`ADD`** | Add a new column | `ALTER TABLE Learners ADD COLUMN phone TEXT;` |
| **`MODIFY`** *(MySQL)* | Change column data type or constraints | `ALTER TABLE Learners MODIFY phone VARCHAR(15) NOT NULL;` |
| **`RENAME COLUMN`** | Rename an existing column | `ALTER TABLE Learners RENAME COLUMN learner_name TO full_name;` |
| **`DROP COLUMN`** | Remove a column permanently | `ALTER TABLE Learners DROP COLUMN phone;` |
| **`RENAME TO`** | Rename the table itself | `ALTER TABLE Learners RENAME TO Students;` |

> **SQLite Note:** SQLite (`3.50.4`) supports `ADD COLUMN`, `RENAME COLUMN`, `DROP COLUMN` (3.35+), and `RENAME TO`, while MySQL's `MODIFY COLUMN` is handled in SQLite by recreating/copying the table if you need to change column data types.

---

## 7. `RENAME` DDL Command

Used to rename an existing database table:

- **MySQL Syntax:**
  ```sql
  RENAME TABLE old_table_name TO new_table_name;
  ```
- **SQLite / Standard `ALTER` Syntax:**
  ```sql
  ALTER TABLE old_table_name RENAME TO new_table_name;
  ```

---

## 8. Important DQL Clauses

| Clause | Role | Example |
|---|---|---|
| `SELECT` | Picks columns (or `*` for all) | `SELECT full_name, city` |
| `DISTINCT` | Removes duplicate values | `SELECT DISTINCT city FROM Learners;` |
| `FROM` | Specifies target table(s) | `FROM Learners` |
| `WHERE` | Filters individual rows before grouping | `WHERE city = 'Nashik'` |
| `GROUP BY` | Groups rows for aggregate calculations | `GROUP BY Learners.learner_id` |
| `HAVING` | Filters **grouped** results after `GROUP BY` | `HAVING COUNT(*) > 1` |
| `ORDER BY` | Sorts results (`ASC` ascending / `DESC` descending) | `ORDER BY marks DESC` |
| `LIMIT` | Restricts number of returned rows | `LIMIT 3` |

### SQL Clause Execution Order
`FROM` / `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`

---

## 9. Aggregate Functions

Aggregate functions compute a single summary value across a set of rows:

| Function | Description | Example |
|---|---|---|
| `COUNT(*)` / `COUNT(col)` | Counts rows (`COUNT(col)` ignores `NULL`) | `COUNT(*) AS total_enrollments` |
| `SUM(col)` | Adds numeric values | `SUM(fee_paid) AS total_fees_collected` |
| `AVG(col)` | Computes average (`ROUND(AVG(col), 2)`) | `ROUND(AVG(marks), 2) AS average_marks` |
| `MAX(col)` | Returns largest value | `MAX(marks) AS highest_marks` |
| `MIN(col)` | Returns smallest value | `MIN(marks) AS lowest_marks` |

---

## 10. SQL Operators

| Category | Operators | Example |
|---|---|---|
| **Arithmetic** | `+`, `-`, `*`, `/`, `%` | `course_fee - 500` |
| **Comparison** | `=`, `>`, `<`, `>=`, `<=`, `!=` or `<>` | `WHERE course_fee > 3500` |
| **Logical** | `AND`, `OR`, `NOT` | `WHERE city = 'Nashik' AND age >= 18` |
| **Range / List** | `BETWEEN ... AND ...`, `IN (...)` | `WHERE marks BETWEEN 80 AND 95` |
| **Pattern** | `LIKE` (`%` multi-char, `_` single-char) | `WHERE full_name LIKE 'R%'` |
| **Null Check** | `IS NULL`, `IS NOT NULL` | `WHERE enrollment_id IS NULL` |

---

## 11. Practice Question Solved (`Learners`, `Courses`, `Enrollments`)

All requirements from Question 11 are implemented across two separate files in `Day-05-SQL/queries/` and verified on [`database/practice.db`](./database/practice.db):

- **Part 1 — Schema & Data ([`02_learners_schema_and_data.sql`](./queries/02_learners_schema_and_data.sql)):**
  - `CREATE TABLE` for 3 linked tables (`Learners`, `Courses`, `Enrollments`) using `PRIMARY KEY` and `FOREIGN KEY`.
  - `ALTER TABLE Learners ADD COLUMN phone TEXT;` & `ALTER TABLE Learners RENAME COLUMN learner_name TO full_name;`.
  - `INSERT INTO` 5 learners (Learner 5 *Sneha Sharma* has 0 enrollments), 5 courses (Course 105 *Generative AI & RAG* has 0 enrollments), and 6 enrollments.
- **Part 2 — Queries, Aggregates & Joins ([`03_learners_queries_and_joins.sql`](./queries/03_learners_queries_and_joins.sql)):**
  - `SELECT` + `WHERE` using `=`, `>`, `<`.
  - `ORDER BY course_fee ASC` and `ORDER BY marks DESC`.
  - Aggregates (`Enrollments`): `COUNT(*) = 6`, `SUM(fee_paid) = 25000.0`, `AVG(marks) = 88.33`, `MAX(marks) = 94.5`, `MIN(marks) = 79.0`.
  - `INNER JOIN` (6 matched rows), `LEFT JOIN` (7 rows, showing *Sneha Sharma* with `NULL`), and `RIGHT JOIN` (7 rows, showing *Generative AI & RAG* with `NULL`).

---

## 12. Useful Links & Quick Revision Checklist

- **SQLite Documentation:** [https://www.sqlite.org/docs.html](https://www.sqlite.org/docs.html)
- **MySQL 8.0 Reference Manual:** [https://dev.mysql.com/doc/refman/8.0/en/](https://dev.mysql.com/doc/refman/8.0/en/)
- **W3Schools SQL Tutorial:** [https://www.w3schools.com/sql/](https://www.w3schools.com/sql/)
- **SQLBolt Interactive Practice:** [https://sqlbolt.com/](https://sqlbolt.com/)

### Quick Revision Checklist
- Remember the 5 SQL groups: **DDL**, **DML**, **DQL**, **DCL**, **TCL**.
- Always enable `PRAGMA foreign_keys = ON;` in SQLite and create parent tables before child tables.
- Know `WHERE` (filters rows before `GROUP BY`) vs. `HAVING` (filters groups after `GROUP BY`).
- Use `INNER JOIN` for matching records only, and `LEFT JOIN` / `RIGHT JOIN` to keep unmatched rows as `NULL`.

---

[⬅️ Back to Day 05 README](./README.md) • [🏠 Training Home](../README.md)
