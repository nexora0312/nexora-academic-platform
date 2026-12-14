-- Reference DDL for a fresh database. Prisma migrations remain authoritative.
-- Do not run this against an existing Prisma-managed database without an approved
-- migration or reset plan.
CREATE DATABASE IF NOT EXISTS campus360
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE campus360;

CREATE TABLE roles (
  id CHAR(36) NOT NULL,
  name VARCHAR(50) NOT NULL,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT roles_pk PRIMARY KEY (id),
  CONSTRAINT roles_name_key UNIQUE (name)
) ENGINE=InnoDB;

CREATE TABLE users (
  id CHAR(36) NOT NULL,
  role_id CHAR(36) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT users_pk PRIMARY KEY (id),
  CONSTRAINT users_email_key UNIQUE (email),
  CONSTRAINT fk_users_role FOREIGN KEY (role_id)
    REFERENCES roles(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_users_role_id (role_id),
  INDEX idx_users_status (status),
  INDEX idx_users_name (last_name, first_name)
) ENGINE=InnoDB;

CREATE TABLE departments (
  id CHAR(36) NOT NULL,
  department_code VARCHAR(20) NOT NULL,
  department_name VARCHAR(150) NOT NULL,
  description TEXT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT departments_pk PRIMARY KEY (id),
  CONSTRAINT departments_department_code_key UNIQUE (department_code),
  INDEX idx_departments_status (status)
) ENGINE=InnoDB;

CREATE TABLE courses (
  id CHAR(36) NOT NULL,
  department_id CHAR(36) NOT NULL,
  course_code VARCHAR(30) NOT NULL,
  course_name VARCHAR(200) NOT NULL,
  description TEXT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT courses_pk PRIMARY KEY (id),
  CONSTRAINT courses_course_code_key UNIQUE (course_code),
  CONSTRAINT fk_courses_department FOREIGN KEY (department_id)
    REFERENCES departments(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_courses_department_id (department_id),
  INDEX idx_courses_status (status)
) ENGINE=InnoDB;

CREATE TABLE student_profiles (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  student_id VARCHAR(50) NOT NULL,
  department_id CHAR(36) NOT NULL,
  enrollment_date DATE NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT student_profiles_pk PRIMARY KEY (id),
  CONSTRAINT student_profiles_user_id_key UNIQUE (user_id),
  CONSTRAINT student_profiles_student_id_key UNIQUE (student_id),
  CONSTRAINT fk_student_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_student_department FOREIGN KEY (department_id)
    REFERENCES departments(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_student_department_id (department_id),
  INDEX idx_student_status (status)
) ENGINE=InnoDB;

CREATE TABLE lecturer_profiles (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  employee_id VARCHAR(50) NOT NULL,
  department_id CHAR(36) NOT NULL,
  designation VARCHAR(100) NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT lecturer_profiles_pk PRIMARY KEY (id),
  CONSTRAINT lecturer_profiles_user_id_key UNIQUE (user_id),
  CONSTRAINT lecturer_profiles_employee_id_key UNIQUE (employee_id),
  CONSTRAINT fk_lecturer_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_lecturer_department FOREIGN KEY (department_id)
    REFERENCES departments(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_lecturer_department_id (department_id),
  INDEX idx_lecturer_status (status)
) ENGINE=InnoDB;
