// ============================================================================
// PLACEPULSE SQL — LIVE BROWSER SQLITE 3 WORKBENCH (WASM via sql.js)
// Runs real relational SQLite queries (PK, FK, CHECK, UNIQUE, JOIN, GROUP BY)
// 100% client-side — works seamlessly on Vercel & VS Code Live Server
// ============================================================================

const THEME_KEY = "placepulse_sql_theme_v3";

const SCHEMA_SQL = `
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS Applications;
DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Departments;

CREATE TABLE Departments (
    dept_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    dept_name TEXT    NOT NULL UNIQUE,
    dept_code TEXT    NOT NULL UNIQUE,
    hod_name  TEXT    NOT NULL,
    building  TEXT    NOT NULL DEFAULT 'Main Academic Block'
);

CREATE TABLE Students (
    student_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name       TEXT    NOT NULL,
    email           TEXT    NOT NULL UNIQUE,
    cgpa            REAL    NOT NULL CHECK (cgpa >= 0.0 AND cgpa <= 10.0),
    graduation_year INTEGER NOT NULL DEFAULT 2026 CHECK (graduation_year BETWEEN 2024 AND 2030),
    dept_id         INTEGER NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES Departments(dept_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE Applications (
    app_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id   INTEGER NOT NULL,
    company_name TEXT    NOT NULL,
    role         TEXT    NOT NULL,
    package_lpa  REAL    NOT NULL CHECK (package_lpa >= 0.0),
    status       TEXT    NOT NULL DEFAULT 'Applied'
                         CHECK (status IN ('Applied', 'Shortlisted', 'Selected', 'Rejected')),
    applied_date TEXT    NOT NULL DEFAULT (DATE('now')),
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    UNIQUE (student_id, company_name, role)
);

INSERT INTO Departments (dept_name, dept_code, hod_name, building) VALUES
    ('AI & Data Science',       'AIDS', 'Dr. Sneha Kulkarni',   'Innovation Wing'),
    ('Computer Engineering',    'COMP', 'Dr. Rajesh Deshpande', 'Tech Center A'),
    ('Information Technology',  'IT',   'Prof. Meenal Joshi',   'Tech Center B'),
    ('Electronics & Telecom',   'ENTC', 'Dr. Vikram Patil',     'Engineering Annex');

INSERT INTO Students (full_name, email, cgpa, graduation_year, dept_id) VALUES
    ('Rutuja Deshmukh',  'rutuja.deshmukh@campus.edu',  9.24, 2026, 1),
    ('Aarav Sharma',     'aarav.sharma@campus.edu',     8.85, 2026, 2),
    ('Priya Nair',       'priya.nair@campus.edu',       9.10, 2026, 1),
    ('Rohan Kulkarni',   'rohan.kulkarni@campus.edu',   7.95, 2026, 2),
    ('Snehal Joshi',     'snehal.joshi@campus.edu',     8.42, 2026, 3),
    ('Karan Verma',      'karan.verma@campus.edu',      7.40, 2026, 4),
    ('Ananya Iyer',      'ananya.iyer@campus.edu',      9.05, 2026, 2),
    ('Siddharth Rao',    'siddharth.rao@campus.edu',    8.15, 2026, 3),
    ('Meera Chavan',     'meera.chavan@campus.edu',     8.60, 2026, 1),
    ('Devendra Pawar',   'devendra.pawar@campus.edu',   7.10, 2026, 4);

INSERT INTO Applications (student_id, company_name, role, package_lpa, status, applied_date) VALUES
    (1, 'Nvidia',             'Junior AI Engineer',         18.5, 'Selected',    '2026-10-12'),
    (1, 'Razorpay',           'Backend Java Engineer',      14.0, 'Shortlisted', '2026-10-19'),
    (2, 'BrowserStack',       'SDET / Full Stack',          15.2, 'Selected',    '2026-10-15'),
    (2, 'TCS Digital',        'Systems Engineer',            7.5, 'Rejected',    '2026-09-28'),
    (3, 'Zoho Corp',          'Software Developer',         10.8, 'Selected',    '2026-10-22'),
    (4, 'Persistent Systems', 'Java Trainee Engineer',       6.5, 'Shortlisted', '2026-11-02'),
    (4, 'Infosys',            'Specialist Programmer',       9.5, 'Applied',     '2026-11-05'),
    (5, 'Barclays',           'Graduate Analyst',           12.0, 'Selected',    '2026-10-30'),
    (6, 'Accenture',          'Associate Software Eng',      4.8, 'Rejected',    '2026-10-18'),
    (7, 'Razorpay',           'Platform Engineer',          16.4, 'Shortlisted', '2026-11-08'),
    (8, 'TCS Digital',        'Backend Developer',           7.5, 'Selected',    '2026-11-01'),
    (8, 'Zoho Corp',          'Product Engineer',           10.5, 'Applied',     '2026-11-10');
`;

const PRESET_QUERIES = [
  {
    id: 1,
    title: "Dept-Wise Student Count & Avg CGPA",
    tags: "LEFT JOIN • GROUP BY • AVG",
    insight: "Summarizes student count, average CGPA, and highest CGPA per department.",
    sql: `SELECT
    d.dept_code,
    d.dept_name,
    COUNT(s.student_id) AS total_students,
    ROUND(COALESCE(AVG(s.cgpa), 0), 2) AS avg_cgpa,
    ROUND(COALESCE(MAX(s.cgpa), 0), 2) AS top_cgpa
FROM Departments d
LEFT JOIN Students s ON d.dept_id = s.dept_id
GROUP BY d.dept_id
ORDER BY avg_cgpa DESC;`
  },
  {
    id: 2,
    title: "Department Placement & Max Package",
    tags: "Multi LEFT JOIN • CASE • MAX",
    insight: "Counts unique Selected students, total applications, and highest LPA per branch.",
    sql: `SELECT
    d.dept_code,
    d.dept_name,
    COUNT(DISTINCT CASE WHEN a.status = 'Selected' THEN s.student_id END) AS placed_students,
    COUNT(a.app_id) AS total_applications,
    ROUND(COALESCE(MAX(CASE WHEN a.status = 'Selected' THEN a.package_lpa END), 0), 2) AS max_package_lpa
FROM Departments d
LEFT JOIN Students s ON d.dept_id = s.dept_id
LEFT JOIN Applications a ON s.student_id = a.student_id
GROUP BY d.dept_id
ORDER BY placed_students DESC, max_package_lpa DESC;`
  },
  {
    id: 3,
    title: "Full 3-Table Recruiter Offer Report",
    tags: "3-Table INNER JOIN • ORDER BY",
    insight: "Joins Applications → Students → Departments to show every application record.",
    sql: `SELECT
    s.full_name AS student_name,
    d.dept_code,
    s.cgpa,
    a.company_name,
    a.role,
    a.package_lpa,
    a.status,
    a.applied_date
FROM Applications a
INNER JOIN Students s ON a.student_id = s.student_id
INNER JOIN Departments d ON s.dept_id = d.dept_id
ORDER BY a.package_lpa DESC, s.cgpa DESC;`
  },
  {
    id: 4,
    title: "Top 5 Selected Offers Leaderboard",
    tags: "WHERE • ORDER BY • LIMIT",
    insight: "Filters only 'Selected' offers and ranks top 5 packages in descending LPA order.",
    sql: `SELECT
    s.full_name,
    d.dept_name,
    a.company_name,
    a.role,
    a.package_lpa
FROM Applications a
INNER JOIN Students s ON a.student_id = s.student_id
INNER JOIN Departments d ON s.dept_id = d.dept_id
WHERE a.status = 'Selected'
ORDER BY a.package_lpa DESC
LIMIT 5;`
  },
  {
    id: 5,
    title: "Unapplied Students (Gap Detection)",
    tags: "LEFT JOIN • WHERE app_id IS NULL",
    insight: "Identifies students who have submitted 0 placement applications so far.",
    sql: `SELECT
    s.student_id,
    s.full_name,
    d.dept_code,
    s.cgpa,
    s.email
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
LEFT JOIN Applications a ON s.student_id = a.student_id
WHERE a.app_id IS NULL
ORDER BY s.cgpa DESC;`
  },
  {
    id: 6,
    title: "High-CGPA Unselected Talent Pool",
    tags: "GROUP BY • HAVING • CGPA >= 8.0",
    insight: "Finds high-performing students (CGPA >= 8.0) who have not received a Selected offer yet.",
    sql: `SELECT
    s.full_name,
    d.dept_code,
    s.cgpa,
    COUNT(a.app_id) AS apps_submitted
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
LEFT JOIN Applications a ON s.student_id = a.student_id
GROUP BY s.student_id
HAVING s.cgpa >= 8.0
   AND SUM(CASE WHEN a.status = 'Selected' THEN 1 ELSE 0 END) = 0
ORDER BY s.cgpa DESC;`
  },
  {
    id: 7,
    title: "Company Hiring & Avg Package",
    tags: "GROUP BY • SUM • AVG • MAX",
    insight: "Compares recruiters by applicants, offers extended, average package, and peak LPA.",
    sql: `SELECT
    company_name,
    COUNT(*) AS total_applicants,
    SUM(CASE WHEN status = 'Selected' THEN 1 ELSE 0 END) AS offers_made,
    ROUND(AVG(package_lpa), 2) AS avg_package_lpa,
    ROUND(MAX(package_lpa), 2) AS highest_package_lpa
FROM Applications
GROUP BY company_name
ORDER BY offers_made DESC, avg_package_lpa DESC;`
  },
  {
    id: 8,
    title: "Application Status Funnel Share (%)",
    tags: "Subquery • GROUP BY • Percentage",
    insight: "Shows pipeline distribution across Selected, Shortlisted, Applied, and Rejected.",
    sql: `SELECT
    status,
    COUNT(*) AS total_count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Applications), 1) AS share_percent
FROM Applications
GROUP BY status
ORDER BY total_count DESC;`
  },
  {
    id: 9,
    title: "Test Duplicate Application Block",
    tags: "UNIQUE Constraint Demo (Expect Error)",
    insight: "Attempts a duplicate (student_id, company_name, role) insert — SQLite blocks it!",
    sql: `-- Expected: UNIQUE constraint failed
INSERT INTO Applications (student_id, company_name, role, package_lpa, status)
VALUES (1, 'Nvidia', 'Junior AI Engineer', 18.5, 'Applied');`
  },
  {
    id: 10,
    title: "Test CHECK & FOREIGN KEY Guard",
    tags: "CHECK / FK Integrity Demo (Expect Error)",
    insight: "Tests invalid CGPA (> 10.0) or missing dept_id — SQLite enforces data integrity!",
    sql: `-- Expected: CHECK constraint failed (cgpa must be between 0.0 and 10.0)
INSERT INTO Students (full_name, email, cgpa, dept_id)
VALUES ('Invalid Demo', 'invalid@campus.edu', 11.4, 1);`
  }
];

// DOM Elements
const engineStatusPill = document.getElementById("engineStatusPill");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const downloadSchemaBtn = document.getElementById("downloadSchemaBtn");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const resetDbBtn = document.getElementById("resetDbBtn");
const statusToast = document.getElementById("statusToast");

const kpiStudents = document.getElementById("kpiStudents");
const kpiDeptsSub = document.getElementById("kpiDeptsSub");
const kpiPlacementRate = document.getElementById("kpiPlacementRate");
const kpiPlacedSub = document.getElementById("kpiPlacedSub");
const kpiMaxPkg = document.getElementById("kpiMaxPkg");
const kpiAvgPkgSub = document.getElementById("kpiAvgPkgSub");
const kpiUnapplied = document.getElementById("kpiUnapplied");
const kpiUnappliedSub = document.getElementById("kpiUnappliedSub");

const presetList = document.getElementById("presetList");
const deptChart = document.getElementById("deptChart");
const sqlEditor = document.getElementById("sqlEditor");
const runQueryBtn = document.getElementById("runQueryBtn");
const clearEditorBtn = document.getElementById("clearEditorBtn");
const queryInsight = document.getElementById("queryInsight");
const queryMeta = document.getElementById("queryMeta");
const resultError = document.getElementById("resultError");
const resultHead = document.getElementById("resultHead");
const resultBody = document.getElementById("resultBody");

const quickAppForm = document.getElementById("quickAppForm");
const quickStudentSelect = document.getElementById("quickStudentSelect");
const quickCompanyInput = document.getElementById("quickCompanyInput");
const quickRoleInput = document.getElementById("quickRoleInput");
const quickPackageInput = document.getElementById("quickPackageInput");
const quickStatusSelect = document.getElementById("quickStatusSelect");

// State
let SQL = null;
let db = null;
let lastResult = { columns: [], values: [] };
let toastTimer = null;

// ----------------------------------------------------------------------------
// THEME & FEEDBACK
// ----------------------------------------------------------------------------
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  if (theme === "dark") {
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "Light";
  } else {
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Dark";
  }
}

function showToast(msg) {
  statusToast.textContent = msg;
  statusToast.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => statusToast.classList.add("hidden"), 2800);
}

// ----------------------------------------------------------------------------
// SQLITE INITIALIZATION
// ----------------------------------------------------------------------------
async function initDatabaseEngine() {
  try {
    if (typeof initSqlJs !== "function") {
      throw new Error("sql.js library unavailable.");
    }
    SQL = await initSqlJs({
      locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });
    createFreshDatabase();
    engineStatusPill.textContent = "SQLite 3 WASM Ready";
    engineStatusPill.classList.add("is-ready");
    renderPresets();
    selectPreset(1);
  } catch (err) {
    engineStatusPill.textContent = "Engine Unavailable";
    engineStatusPill.classList.add("is-error");
    showSqlError(
      `Could not load SQLite WebAssembly engine (${err.message}). If opened via file://, run with VS Code Live Server or view the deployed Vercel link.`
    );
  }
}

function createFreshDatabase() {
  if (db) db.close();
  db = new SQL.Database();
  db.run(SCHEMA_SQL);
  refreshDashboardWidgets();
}

// ----------------------------------------------------------------------------
// DASHBOARD KPIS, CHART & STUDENT DROPDOWN FROM LIVE SQL
// ----------------------------------------------------------------------------
function scalarQuery(sql) {
  const res = db.exec(sql);
  if (!res.length || !res[0].values.length) return 0;
  return res[0].values[0][0] ?? 0;
}

function refreshDashboardWidgets() {
  if (!db) return;

  const totalDepts = Number(scalarQuery("SELECT COUNT(*) FROM Departments;"));
  const totalStudents = Number(scalarQuery("SELECT COUNT(*) FROM Students;"));
  const placedCount = Number(
    scalarQuery("SELECT COUNT(DISTINCT student_id) FROM Applications WHERE status = 'Selected';")
  );
  const maxPkg = Number(
    scalarQuery("SELECT COALESCE(MAX(package_lpa), 0) FROM Applications WHERE status = 'Selected';")
  );
  const avgPkg = Number(
    scalarQuery("SELECT ROUND(COALESCE(AVG(package_lpa), 0), 2) FROM Applications WHERE status = 'Selected';")
  );
  const unappliedCount = Number(
    scalarQuery(`
      SELECT COUNT(*) FROM Students s
      LEFT JOIN Applications a ON s.student_id = a.student_id
      WHERE a.app_id IS NULL;
    `)
  );

  const placementRate = totalStudents === 0 ? 0 : Math.round((placedCount / totalStudents) * 100);

  kpiStudents.textContent = String(totalStudents);
  kpiDeptsSub.textContent = `Across ${totalDepts} departments`;
  kpiPlacementRate.textContent = `${placementRate}%`;
  kpiPlacedSub.textContent = `${placedCount} of ${totalStudents} students selected`;
  kpiMaxPkg.textContent = `${maxPkg} LPA`;
  kpiAvgPkgSub.textContent = `Avg Selected: ${avgPkg} LPA`;
  kpiUnapplied.textContent = String(unappliedCount);
  kpiUnappliedSub.textContent =
    unappliedCount === 1 ? "1 student with 0 applications" : `${unappliedCount} students with 0 applications`;

  renderDeptChart();
  populateStudentDropdown();
}

function renderDeptChart() {
  const res = db.exec(`
    SELECT
      d.dept_code,
      COUNT(DISTINCT s.student_id) AS students,
      COUNT(DISTINCT CASE WHEN a.status = 'Selected' THEN s.student_id END) AS placed
    FROM Departments d
    LEFT JOIN Students s ON d.dept_id = s.dept_id
    LEFT JOIN Applications a ON s.student_id = a.student_id
    GROUP BY d.dept_id
    ORDER BY placed DESC, students DESC;
  `);

  deptChart.innerHTML = "";
  if (!res.length) return;

  res[0].values.forEach(([code, students, placed]) => {
    const pct = students > 0 ? Math.round((placed / students) * 100) : 0;

    const row = document.createElement("div");
    row.className = "chart-row";

    const labelRow = document.createElement("div");
    labelRow.className = "chart-label-row";
    const span = document.createElement("span");
    span.textContent = code;
    const strong = document.createElement("strong");
    strong.textContent = `${placed}/${students} placed (${pct}%)`;
    labelRow.appendChild(span);
    labelRow.appendChild(strong);

    const track = document.createElement("div");
    track.className = "chart-bar-track";
    const fill = document.createElement("div");
    fill.className = "chart-bar-fill";
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    row.appendChild(labelRow);
    row.appendChild(track);
    deptChart.appendChild(row);
  });
}

function populateStudentDropdown() {
  const res = db.exec("SELECT student_id, full_name FROM Students ORDER BY full_name ASC;");
  quickStudentSelect.innerHTML = "";
  if (!res.length) return;

  res[0].values.forEach(([id, name]) => {
    const opt = document.createElement("option");
    opt.value = String(id);
    opt.textContent = `${name} (#${id})`;
    quickStudentSelect.appendChild(opt);
  });
}

// ----------------------------------------------------------------------------
// PRESETS & SQL EXECUTION
// ----------------------------------------------------------------------------
function renderPresets() {
  presetList.innerHTML = "";
  PRESET_QUERIES.forEach((preset) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-btn";
    btn.dataset.presetId = String(preset.id);

    const textWrap = document.createElement("div");
    const title = document.createElement("span");
    title.className = "preset-title";
    title.textContent = preset.title;
    const tags = document.createElement("span");
    tags.className = "preset-tags";
    tags.textContent = preset.tags;
    textWrap.appendChild(title);
    textWrap.appendChild(tags);

    const num = document.createElement("span");
    num.className = "preset-num";
    num.textContent = `Q${preset.id}`;

    btn.appendChild(textWrap);
    btn.appendChild(num);
    btn.addEventListener("click", () => selectPreset(preset.id));
    presetList.appendChild(btn);
  });
}

function highlightActivePreset(presetId) {
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.presetId) === presetId);
  });
}

function selectPreset(presetId) {
  const preset = PRESET_QUERIES.find((p) => p.id === presetId);
  if (!preset) return;
  highlightActivePreset(presetId);
  queryInsight.textContent = preset.insight;
  sqlEditor.value = preset.sql;
  executeSql(preset.sql);
}

function showSqlError(message) {
  resultError.textContent = `SQLite Error: ${message}`;
  resultError.classList.remove("hidden");
  resultHead.innerHTML = "";
  resultBody.innerHTML = `<tr><td class="empty-cell">Fix or modify the query above and click Run SQL Query.</td></tr>`;
  lastResult = { columns: [], values: [] };
}

function clearSqlError() {
  resultError.textContent = "";
  resultError.classList.add("hidden");
}

function executeSql(rawSql) {
  if (!db) return;
  const query = rawSql.trim();
  if (!query) {
    showSqlError("SQL editor is empty.");
    return;
  }

  clearSqlError();
  const start = performance.now();

  try {
    db.run("PRAGMA foreign_keys = ON;");
    const results = db.exec(query);
    const elapsed = (performance.now() - start).toFixed(2);

    refreshDashboardWidgets();

    if (results.length === 0) {
      const changes = db.getRowsModified();
      lastResult = { columns: [], values: [] };
      resultHead.innerHTML = "";
      resultBody.innerHTML = `<tr><td class="empty-cell">Statement executed successfully (${changes} row(s) affected in ${elapsed} ms).</td></tr>`;
      queryMeta.textContent = `${changes} modified • ${elapsed} ms`;
      return;
    }

    const lastSet = results[results.length - 1];
    lastResult = { columns: lastSet.columns, values: lastSet.values };
    renderResultTable(lastSet.columns, lastSet.values);
    queryMeta.textContent = `${lastSet.values.length} rows • ${elapsed} ms`;
  } catch (err) {
    const elapsed = (performance.now() - start).toFixed(2);
    queryMeta.textContent = `Blocked • ${elapsed} ms`;
    showSqlError(err.message);
  }
}

function createStatusBadge(val) {
  const span = document.createElement("span");
  const normalized = String(val).toLowerCase();
  span.className = `badge badge-${normalized}`;
  span.textContent = String(val);
  return span;
}

function renderResultTable(columns, rows) {
  resultHead.innerHTML = "";
  resultBody.innerHTML = "";

  const headRow = document.createElement("tr");
  columns.forEach((col) => {
    const th = document.createElement("th");
    th.textContent = col;
    headRow.appendChild(th);
  });
  resultHead.appendChild(headRow);

  if (rows.length === 0) {
    const emptyRow = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = columns.length;
    td.className = "empty-cell";
    td.textContent = "Query executed successfully and returned 0 matching rows.";
    emptyRow.appendChild(td);
    resultBody.appendChild(emptyRow);
    return;
  }

  const statusColIdx = columns.findIndex((c) => c.toLowerCase() === "status");

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    row.forEach((cellVal, idx) => {
      const td = document.createElement("td");
      if (idx === statusColIdx && cellVal !== null) {
        td.appendChild(createStatusBadge(cellVal));
      } else {
        td.textContent = cellVal === null ? "NULL" : String(cellVal);
      }
      tr.appendChild(td);
    });
    resultBody.appendChild(tr);
  });
}

// ----------------------------------------------------------------------------
// QUICK INSERT, CSV EXPORT & SCHEMA DOWNLOAD
// ----------------------------------------------------------------------------
quickAppForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!db) return;

  const studentId = Number(quickStudentSelect.value);
  const company = quickCompanyInput.value.trim();
  const role = quickRoleInput.value.trim();
  const pkg = Number(quickPackageInput.value);
  const status = quickStatusSelect.value;

  if (!company || !role || Number.isNaN(pkg) || pkg < 0) {
    showToast("Please fill in company, role, and a non-negative package.");
    return;
  }

  clearSqlError();
  try {
    db.run(
      `INSERT INTO Applications (student_id, company_name, role, package_lpa, status)
       VALUES (?, ?, ?, ?, ?);`,
      [studentId, company, role, pkg, status]
    );
    refreshDashboardWidgets();
    const previewQuery = `SELECT s.full_name, d.dept_code, a.company_name, a.role, a.package_lpa, a.status
FROM Applications a
INNER JOIN Students s ON a.student_id = s.student_id
INNER JOIN Departments d ON s.dept_id = d.dept_id
ORDER BY a.app_id DESC;`;
    highlightActivePreset(-1);
    queryInsight.textContent = `Inserted application for Student #${studentId} at ${company}.`;
    sqlEditor.value = previewQuery;
    executeSql(previewQuery);
    quickAppForm.reset();
    quickPackageInput.value = "12.0";
    showToast(`Inserted "${company} — ${role}" into SQLite.`);
  } catch (err) {
    showSqlError(err.message);
    showToast("Insert blocked by SQLite constraint — inspect error banner.");
  }
});

exportCsvBtn.addEventListener("click", () => {
  if (!lastResult.columns.length) {
    showToast("Run a SELECT query first to export CSV.");
    return;
  }

  const escapeCsv = (val) => {
    const str = val === null ? "" : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const lines = [
    lastResult.columns.map(escapeCsv).join(","),
    ...lastResult.values.map((row) => row.map(escapeCsv).join(","))
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "placepulse-query-result.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported query result as CSV.");
});

downloadSchemaBtn.addEventListener("click", () => {
  const blob = new Blob([SCHEMA_SQL.trim()], { type: "text/sql;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "schema.sql";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Downloaded schema.sql.");
});

// ----------------------------------------------------------------------------
// EVENT LISTENERS
// ----------------------------------------------------------------------------
document.querySelectorAll(".er-table-card").forEach((card) => {
  card.addEventListener("click", () => {
    const table = card.dataset.table;
    const query = `SELECT * FROM ${table};`;
    highlightActivePreset(-1);
    queryInsight.textContent = `Inspecting all rows in the ${table} table.`;
    sqlEditor.value = query;
    executeSql(query);
  });
});

runQueryBtn.addEventListener("click", () => {
  highlightActivePreset(-1);
  queryInsight.textContent = "Custom SQLite query execution.";
  executeSql(sqlEditor.value);
});

sqlEditor.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    runQueryBtn.click();
  }
});

clearEditorBtn.addEventListener("click", () => {
  sqlEditor.value = "";
  sqlEditor.focus();
});

resetDbBtn.addEventListener("click", () => {
  if (!db) return;
  createFreshDatabase();
  selectPreset(1);
  showToast("SQLite database reset to original seed records.");
});

themeToggleBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// Initialize
initTheme();
initDatabaseEngine();
