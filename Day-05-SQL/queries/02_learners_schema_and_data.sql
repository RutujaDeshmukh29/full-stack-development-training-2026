-- ============================================================================
-- Day 05 SQL Task — Part 1: Schema Creation, Alterations & Sample Data (DDL + DML)
-- Tables: Learners, Courses, Enrollments (3 linked tables)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- Clean reset so this script can be re-run safely without duplicate errors
DROP TABLE IF EXISTS Enrollments;
DROP TABLE IF EXISTS Courses;
DROP TABLE IF EXISTS Learners;

-- 1. CREATE TABLE: Learners (Parent Table 1)
CREATE TABLE Learners (
    learner_id INTEGER PRIMARY KEY,
    learner_name TEXT NOT NULL,
    city TEXT NOT NULL,
    email TEXT UNIQUE
);

-- 2. ALTER TABLE: Add a new column and rename an existing column
ALTER TABLE Learners
ADD COLUMN phone TEXT;

ALTER TABLE Learners
RENAME COLUMN learner_name TO full_name;

-- 3. CREATE TABLE: Courses (Parent Table 2)
CREATE TABLE Courses (
    course_id INTEGER PRIMARY KEY,
    course_name TEXT NOT NULL,
    category TEXT NOT NULL,
    course_fee REAL NOT NULL CHECK (course_fee > 0)
);

-- 4. CREATE TABLE: Enrollments (Child Table linking Learners & Courses via Foreign Keys)
CREATE TABLE Enrollments (
    enrollment_id INTEGER PRIMARY KEY,
    learner_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    fee_paid REAL NOT NULL CHECK (fee_paid >= 0),
    marks REAL CHECK (marks >= 0 AND marks <= 100),
    enrolled_date TEXT DEFAULT CURRENT_DATE,
    FOREIGN KEY (learner_id) REFERENCES Learners(learner_id),
    FOREIGN KEY (course_id) REFERENCES Courses(course_id)
);

-- 5. INSERT INTO: Populate Learners (Learner 5 has 0 enrollments for LEFT JOIN demo)
INSERT INTO Learners (learner_id, full_name, city, email, phone)
VALUES
    (1, 'Rutuja Deshmukh', 'Nashik', 'rutuja@example.com', '9876543210'),
    (2, 'Kaveri Patil',    'Pune',   'kaveri@example.com', '9876543211'),
    (3, 'Pratik Joshi',    'Mumbai', 'pratik@example.com', '9876543212'),
    (4, 'Tushar Kulkarni', 'Nashik', 'tushar@example.com', '9876543213'),
    (5, 'Sneha Sharma',    'Pune',   'sneha@example.com',  '9876543214');

-- 6. INSERT INTO: Populate Courses (Course 105 has 0 enrollments for RIGHT JOIN demo)
INSERT INTO Courses (course_id, course_name, category, course_fee)
VALUES
    (101, 'HTML5 & CSS3 Foundations',   'Frontend', 2500.00),
    (102, 'JavaScript & DOM',           'Frontend', 3500.00),
    (103, 'SQL & Relational Databases', 'Database', 4000.00),
    (104, 'Java & Spring Boot',         'Backend',  6000.00),
    (105, 'Generative AI & RAG',        'AI',       7500.00);

-- 7. INSERT INTO: Populate Enrollments linking Learners and Courses
INSERT INTO Enrollments (enrollment_id, learner_id, course_id, fee_paid, marks, enrolled_date)
VALUES
    (1, 1, 103, 4000.00, 94.5, '2026-12-09'),
    (2, 1, 104, 6000.00, 91.0, '2026-12-10'),
    (3, 2, 101, 2500.00, 88.0, '2026-12-10'),
    (4, 2, 103, 3500.00, 92.5, '2026-12-11'),
    (5, 3, 102, 3500.00, 79.0, '2026-12-12'),
    (6, 4, 104, 5500.00, 85.0, '2026-12-13');
