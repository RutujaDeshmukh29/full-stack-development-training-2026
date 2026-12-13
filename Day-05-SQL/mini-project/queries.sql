-- ============================================================================
-- PLACEPULSE SQL — 10 ANALYTICAL & CONSTRAINT QUERIES (SQLite 3)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Department-wise student count & average CGPA (LEFT JOIN + GROUP BY)
SELECT
    d.dept_code,
    d.dept_name,
    COUNT(s.student_id) AS total_students,
    ROUND(COALESCE(AVG(s.cgpa), 0), 2) AS avg_cgpa,
    ROUND(COALESCE(MAX(s.cgpa), 0), 2) AS top_cgpa
FROM Departments d
LEFT JOIN Students s ON d.dept_id = s.dept_id
GROUP BY d.dept_id
ORDER BY avg_cgpa DESC;

-- 2. Department placement summary: placed count, offers & highest package
SELECT
    d.dept_code,
    d.dept_name,
    COUNT(DISTINCT CASE WHEN a.status = 'Selected' THEN s.student_id END) AS placed_students,
    COUNT(a.app_id) AS total_applications,
    ROUND(COALESCE(MAX(CASE WHEN a.status = 'Selected' THEN a.package_lpa END), 0), 2) AS max_package_lpa
FROM Departments d
LEFT JOIN Students s ON d.dept_id = s.dept_id
LEFT JOIN Applications a ON s.student_id = a.student_id
GROUP BY d.dept_id
ORDER BY placed_students DESC, max_package_lpa DESC;

-- 3. Complete 3-table recruiter offer report (INNER JOIN)
SELECT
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
ORDER BY a.package_lpa DESC, s.cgpa DESC;

-- 4. Top Selected Placement Offers Leaderboard (WHERE + ORDER BY + LIMIT)
SELECT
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
LIMIT 5;

-- 5. Unapplied Gap Detection: students with zero applications (LEFT JOIN + IS NULL)
SELECT
    s.student_id,
    s.full_name,
    d.dept_code,
    s.cgpa,
    s.email
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
LEFT JOIN Applications a ON s.student_id = a.student_id
WHERE a.app_id IS NULL
ORDER BY s.cgpa DESC;

-- 6. High-CGPA Unplaced Talent Pool (CGPA >= 8.0 and not yet Selected)
SELECT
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
ORDER BY s.cgpa DESC;

-- 7. Company Hiring Breakdown (GROUP BY company_name + AVG / MAX)
SELECT
    company_name,
    COUNT(*) AS total_applicants,
    SUM(CASE WHEN status = 'Selected' THEN 1 ELSE 0 END) AS offers_made,
    ROUND(AVG(package_lpa), 2) AS avg_package_lpa,
    ROUND(MAX(package_lpa), 2) AS highest_package_lpa
FROM Applications
GROUP BY company_name
ORDER BY offers_made DESC, avg_package_lpa DESC;

-- 8. Application Status Funnel Breakdown
SELECT
    status,
    COUNT(*) AS total_count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Applications), 1) AS share_percent
FROM Applications
GROUP BY status
ORDER BY total_count DESC;

-- 9. Duplicate Application Constraint Safety Test (EXPECTED TO FAIL WITH UNIQUE CONSTRAINT)
-- Demonstrates UNIQUE(student_id, company_name, role) blocking duplicate submissions:
-- INSERT INTO Applications (student_id, company_name, role, package_lpa, status)
-- VALUES (1, 'Nvidia', 'Junior AI Engineer', 18.5, 'Applied');

-- 10. CHECK & FOREIGN KEY Integrity Protection Tests (EXPECTED TO FAIL)
-- Invalid CGPA (> 10.0):
-- INSERT INTO Students (full_name, email, cgpa, dept_id) VALUES ('Test User', 'test@campus.edu', 11.2, 1);
-- Invalid Foreign Key (non-existent dept_id = 999):
-- INSERT INTO Students (full_name, email, cgpa, dept_id) VALUES ('Test User', 'test2@campus.edu', 8.1, 999);
