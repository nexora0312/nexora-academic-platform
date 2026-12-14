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
