-- Duplicate email verification
SELECT email, COUNT(*) AS duplicate_count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- Duplicate department code verification
SELECT department_code, COUNT(*) AS duplicate_count
FROM departments
GROUP BY department_code
HAVING COUNT(*) > 1;

-- Duplicate course code verification
SELECT course_code, COUNT(*) AS duplicate_count
FROM courses
GROUP BY course_code
HAVING COUNT(*) > 1;

-- Invalid department relationship verification
SELECT c.id, c.department_id
FROM courses c
LEFT JOIN departments d
    ON d.id = c.department_id
WHERE d.id IS NULL;
