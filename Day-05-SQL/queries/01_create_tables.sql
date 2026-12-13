-- -- CREATE TABLE IF NOT EXISTS Student1 (
-- --     roll_no INTEGER PRIMARY KEY,
-- --     name TEXT NOT NULL,
-- --     age INTEGER,
-- --     gender TEXT CHECK (
-- --         gender IN ('Male', 'Female', 'Other')
-- --     ),
-- --     mobile_no TEXT UNIQUE,
-- --     email TEXT UNIQUE,
-- --     percentage REAL,
-- --     date_of_birth TEXT,
-- --     admission_date TEXT DEFAULT CURRENT_TIMESTAMP,
-- --     is_active INTEGER DEFAULT 1 CHECK (is_active IN (0, 1))
-- -- );

-- -- INSERT INTO Student1 (
-- --     roll_no,
-- --     name,
-- --     age,
-- --     gender,
-- --     mobile_no,
-- --     email,
-- --     percentage,
-- --     date_of_birth,
-- --     is_active
-- -- )
-- -- VALUES (
-- --     1,
-- --     'Rutuja',
-- --     20,
-- --     'Female',
-- --     '9876543210',
-- --     'rutuja@example.com',
-- --     85.50,
-- --     '2006-05-10',
-- --     1
-- -- );

-- -- SELECT * FROM Student1;

-- -- INSERT INTO Student1 (
-- --     roll_no,
-- --     name,
-- --     age,
-- --     gender,
-- --     mobile_no,
-- --     email,
-- --     percentage,
-- --     date_of_birth,
-- --     is_active
-- -- )
-- -- VALUES (
-- --     2,
-- --     'Kaveri',
-- --     19,
-- --     'Female',
-- --     '9876543211',
-- --     'kaveri@gmail.com',
-- --     92.82,
-- --     '2007-05-20',
-- --     1
-- -- )    

-- -- UPDATE Student1
-- -- SET percentage = 95.00
-- -- WHERE roll_no = 1;

-- -- SELECT * FROM Student1 
-- -- WHERE ROLL_NO = 1;

-- PRAGMA foreign_keys = ON;

-- CREATE TABLE IF NOT EXISTS Student_Marks (
--     marks_id INTEGER PRIMARY KEY,
--     roll_no INTEGER NOT NULL,
--     subject TEXT NOT NULL,
--     marks REAL,
--     FOREIGN KEY (roll_no)
--         REFERENCES Student1(roll_no)
-- );

-- INSERT INTO Student_Marks (roll_no, subject, marks)
-- VALUES (1, 'Java', 90);

-- INSERT INTO Student_Marks (roll_no, subject, marks)
-- VALUES (2, 'Java', 92);

-- SELECT * FROM Student_Marks;

-- INSERT INTO Student_Marks (roll_no, subject, marks)
-- VALUES (99, 'Java', 80);

-- SELECT
--     Student1.roll_no,
--     Student1.name,
--     Student_Marks.subject,
--     Student_Marks.marks
-- FROM Student1
-- JOIN Student_Marks
--     ON Student1.roll_no = Student_Marks.roll_no;

--JOIN Operators:

CREATE TABLE IF NOT EXISTS DEPARTMENT (
    dept_id INTEGER PRIMARY KEY,
    dept_name TEXT NOT NULL,
    location TEXT
);

CREATE TABLE IF NOT EXISTS EMPLOYEE (
    emp_id INTEGER PRIMARY KEY,
    emp_name TEXT NOT NULL,
    dept_id INTEGER,
    FOREIGN KEY (dept_id)
        REFERENCES DEPARTMENT(dept_id)
);

INSERT INTO DEPARTMENT (dept_id, dept_name, location)
VALUES (1, 'WEB DEVELOPMENT', 'NASHIK'),
       (2, 'Finance', 'PUNE'),
       (3, 'IT', 'BANGALORE'),
       (4, 'Marketing', 'MUMBAI');
    
INSERT INTO EMPLOYEE (emp_id, emp_name, dept_id)
VALUES (1, 'Rutuja', 1),
        (2, 'Kaveri', 2),
        (3, 'Pratik', 3),
        (4, 'Tushar', 4);

SELECT EMPLOYEE.emp_id, EMPLOYEE.emp_name, DEPARTMENT.dept_name
FROM EMPLOYEE
INNER JOIN DEPARTMENT
    ON EMPLOYEE.dept_id = DEPARTMENT.dept_id;

-- ALTER TABLE EMPLOYEE
-- ADD COLUMN salary REAL;

-- UPDATE EMPLOYEE
-- SET salary = 50000
-- WHERE emp_id = 1;

-- UPDATE EMPLOYEE
-- SET salary = 60000 
-- WHERE emp_id = 2;

-- UPDATE EMPLOYEE
-- SET salary = 55000
-- WHERE emp_id = 3;

-- UPDATE EMPLOYEE
-- SET salary = 45000
-- WHERE emp_id = 4;

SELECT * FROM EMPLOYEE;
SELECT * FROM DEPARTMENT;