USE campus360;

SHOW TABLES;

DESCRIBE roles;
DESCRIBE users;
DESCRIBE departments;
DESCRIBE courses;
DESCRIBE student_profiles;
DESCRIBE lecturer_profiles;

SELECT * FROM roles;

SELECT COUNT(*) AS total_roles FROM roles;
SELECT COUNT(*) AS total_users FROM users;
SELECT COUNT(*) AS total_departments FROM departments;
SELECT COUNT(*) AS total_courses FROM courses;

SELECT
  u.id,
  u.email,
  r.name AS role_name
FROM users AS u
INNER JOIN roles AS r ON r.id = u.role_id;

SELECT
  c.course_code,
  c.course_name,
  d.department_name
FROM courses AS c
INNER JOIN departments AS d ON d.id = c.department_id;

SELECT
  s.student_id,
  u.first_name,
  u.last_name,
  d.department_name
FROM student_profiles AS s
INNER JOIN users AS u ON u.id = s.user_id
INNER JOIN departments AS d ON d.id = s.department_id;

SELECT
  l.employee_id,
  u.first_name,
  u.last_name,
  d.department_name
FROM lecturer_profiles AS l
INNER JOIN users AS u ON u.id = l.user_id
INNER JOIN departments AS d ON d.id = l.department_id;

-- LMSSMS 29: department and course verification queries
SELECT
  id,
  department_code,
  department_name,
  description,
  status,
  created_at
FROM departments
ORDER BY department_name ASC;

SELECT *
FROM departments
WHERE id = ?
LIMIT 1;

SELECT id
FROM departments
WHERE department_code = ?
LIMIT 1;

SELECT
  c.id,
  c.course_code,
  c.course_name,
  c.description,
  c.status,
  d.id AS department_id,
  d.department_code,
  d.department_name
FROM courses c
INNER JOIN departments d ON d.id = c.department_id
ORDER BY c.course_name ASC;

SELECT
  id,
  course_code,
  course_name,
  status
FROM courses
WHERE department_id = ?
ORDER BY course_name ASC;

SELECT id
FROM courses
WHERE course_code = ?
LIMIT 1;

INSERT INTO departments (
  id,
  department_code,
  department_name,
  description,
  status
)
VALUES (?, ?, ?, ?, 'ACTIVE');

INSERT INTO courses (
  id,
  department_id,
  course_code,
  course_name,
  description,
  status
)
VALUES (?, ?, ?, ?, ?, 'ACTIVE');

UPDATE departments
SET
  department_name = ?,
  description = ?
WHERE id = ?;

UPDATE courses
SET
  course_name = ?,
  description = ?,
  department_id = ?
WHERE id = ?;

SELECT
  d.department_name,
  COUNT(c.id) AS total_courses
FROM departments d
LEFT JOIN courses c ON c.department_id = d.id
GROUP BY d.id, d.department_name;
