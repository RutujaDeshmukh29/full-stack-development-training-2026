-- ============================================================================
-- PLACEPULSE SQL — CAMPUS PLACEMENT & COURSE ANALYTICS SCHEMA (SQLite 3)
-- 3 Normalized Tables with Primary Keys, Foreign Keys, CHECK & UNIQUE rules
-- ============================================================================

PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS Applications;
DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Departments;

-- 1. Parent Table: Academic Departments
CREATE TABLE Departments (
    dept_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    dept_name TEXT    NOT NULL UNIQUE,
    dept_code TEXT    NOT NULL UNIQUE,
    hod_name  TEXT    NOT NULL,
    building  TEXT    NOT NULL DEFAULT 'Main Academic Block'
);

-- 2. Child Table (1:N with Departments): Enrolled Final-Year Students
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

-- 3. Child Table (1:N with Students): Company Placement Applications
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

-- ============================================================================
-- SEED SAMPLE DATA
-- ============================================================================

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
-- Note: Students 9 (Meera Chavan) and 10 (Devendra Pawar) intentionally have 0 applications
-- to demonstrate LEFT JOIN gap detection queries.
