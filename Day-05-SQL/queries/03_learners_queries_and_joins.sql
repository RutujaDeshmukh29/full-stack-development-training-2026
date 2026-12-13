-- ============================================================================
-- Day 05 SQL Task — Part 2: Queries, Filtering, Sorting, Aggregates & Joins (DQL)
-- Run 02_learners_schema_and_data.sql first to create and populate the 3 tables.
-- ============================================================================

-- 1. SELECT ALL RECORDS FROM EACH TABLE
SELECT * FROM Learners;
SELECT * FROM Courses;
SELECT * FROM Enrollments;

-- 2. WHERE CONDITION WITH OPERATORS (=, >, <)
-- Equal (=): Learners from Nashik
SELECT learner_id, full_name, city, phone
FROM Learners
WHERE city = 'Nashik';

-- Greater than (>): Courses with fee greater than 3500
SELECT course_id, course_name, course_fee
FROM Courses
WHERE course_fee > 3500;

-- Less than (<): Enrollments with marks below 90
SELECT enrollment_id, learner_id, course_id, marks
FROM Enrollments
WHERE marks < 90;

-- 3. ORDER BY ASC AND ORDER BY DESC
-- Ascending (ASC): Sort courses from lowest fee to highest fee
SELECT course_name, category, course_fee
FROM Courses
ORDER BY course_fee ASC;

-- Descending (DESC): Sort enrollments from highest marks to lowest marks
SELECT enrollment_id, learner_id, course_id, marks
FROM Enrollments
ORDER BY marks DESC;

-- 4. AGGREGATE FUNCTIONS (COUNT, SUM, AVG, MAX, MIN)
SELECT
    COUNT(*) AS total_enrollments,
    SUM(fee_paid) AS total_fees_collected,
    ROUND(AVG(marks), 2) AS average_marks,
    MAX(marks) AS highest_marks,
    MIN(marks) AS lowest_marks
FROM Enrollments;

-- Course fee summary using aggregates
SELECT
    COUNT(*) AS total_courses,
    SUM(course_fee) AS sum_of_all_course_fees,
    ROUND(AVG(course_fee), 2) AS avg_course_fee,
    MAX(course_fee) AS costliest_course_fee,
    MIN(course_fee) AS cheapest_course_fee
FROM Courses;

-- Aggregate grouped per learner
SELECT
    Learners.full_name,
    COUNT(Enrollments.enrollment_id) AS courses_enrolled,
    SUM(Enrollments.fee_paid) AS total_fee_paid
FROM Learners
INNER JOIN Enrollments
    ON Learners.learner_id = Enrollments.learner_id
GROUP BY Learners.learner_id, Learners.full_name
ORDER BY total_fee_paid DESC;

-- 5. JOINS: INNER JOIN, LEFT JOIN, RIGHT JOIN
-- INNER JOIN: Shows only learners who have enrolled in a course (with course name)
SELECT
    Enrollments.enrollment_id,
    Learners.full_name,
    Learners.city,
    Courses.course_name,
    Enrollments.fee_paid,
    Enrollments.marks
FROM Enrollments
INNER JOIN Learners
    ON Enrollments.learner_id = Learners.learner_id
INNER JOIN Courses
    ON Enrollments.course_id = Courses.course_id
ORDER BY Enrollments.enrollment_id ASC;

-- LEFT JOIN: Shows ALL learners, including Sneha Sharma (NULL enrollment)
SELECT
    Learners.learner_id,
    Learners.full_name,
    Learners.city,
    Enrollments.course_id,
    Enrollments.fee_paid
FROM Learners
LEFT JOIN Enrollments
    ON Learners.learner_id = Enrollments.learner_id
ORDER BY Learners.learner_id ASC;

-- RIGHT JOIN: Shows ALL courses, including Generative AI & RAG (NULL enrollment)
SELECT
    Enrollments.enrollment_id,
    Enrollments.learner_id,
    Courses.course_id,
    Courses.course_name,
    Courses.course_fee
FROM Enrollments
RIGHT JOIN Courses
    ON Enrollments.course_id = Courses.course_id
ORDER BY Courses.course_id ASC;
