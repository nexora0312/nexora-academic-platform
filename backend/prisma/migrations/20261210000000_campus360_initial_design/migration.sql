-- Align the original Prisma schema with the Campus360 six-table foundation.
-- Existing profile display names are split into the new user name fields where possible.
ALTER TABLE `roles`
  ADD COLUMN `description` VARCHAR(255) NULL,
  RENAME COLUMN `createdAt` TO `created_at`,
  DROP COLUMN `updatedAt`,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE `users`
  ADD COLUMN `first_name` VARCHAR(100) NOT NULL DEFAULT '',
  ADD COLUMN `last_name` VARCHAR(100) NOT NULL DEFAULT '',
  ADD COLUMN `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE';

UPDATE `users` AS u
LEFT JOIN `student_profiles` AS sp ON sp.`userId` = u.`id`
LEFT JOIN `lecturer_profiles` AS lp ON lp.`userId` = u.`id`
SET
  u.`first_name` = LEFT(SUBSTRING_INDEX(COALESCE(sp.`displayName`, lp.`displayName`, ''), ' ', 1), 100),
  u.`last_name` = CASE
    WHEN LOCATE(' ', COALESCE(sp.`displayName`, lp.`displayName`, '')) = 0 THEN ''
    ELSE LEFT(TRIM(SUBSTRING(
      COALESCE(sp.`displayName`, lp.`displayName`, ''),
      LOCATE(' ', COALESCE(sp.`displayName`, lp.`displayName`, '')) + 1
    )), 100)
  END
WHERE COALESCE(sp.`displayName`, lp.`displayName`, '') <> '';

UPDATE `users`
SET `status` = IF(`isActive`, 'ACTIVE', 'INACTIVE');

ALTER TABLE `users`
  ALTER COLUMN `first_name` DROP DEFAULT,
  ALTER COLUMN `last_name` DROP DEFAULT;

ALTER TABLE `users`
  DROP FOREIGN KEY `users_roleId_fkey`,
  DROP INDEX `users_roleId_idx`,
  DROP COLUMN `isActive`,
  RENAME COLUMN `roleId` TO `role_id`,
  RENAME COLUMN `passwordHash` TO `password_hash`,
  RENAME COLUMN `createdAt` TO `created_at`,
  RENAME COLUMN `updatedAt` TO `updated_at`,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD INDEX `idx_users_role_id` (`role_id`),
  ADD INDEX `idx_users_status` (`status`),
  ADD INDEX `idx_users_name` (`last_name`, `first_name`),
  ADD CONSTRAINT `fk_users_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `departments`
  DROP INDEX `departments_code_key`,
  RENAME COLUMN `code` TO `department_code`,
  RENAME COLUMN `name` TO `department_name`,
  RENAME COLUMN `createdAt` TO `created_at`,
  RENAME COLUMN `updatedAt` TO `updated_at`,
  MODIFY COLUMN `department_name` VARCHAR(150) NOT NULL,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD COLUMN `description` TEXT NULL,
  ADD COLUMN `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  ADD CONSTRAINT `departments_department_code_key` UNIQUE (`department_code`),
  ADD INDEX `idx_departments_status` (`status`);

ALTER TABLE `courses`
  DROP FOREIGN KEY `courses_departmentId_fkey`,
  DROP INDEX `courses_code_key`,
  DROP INDEX `courses_departmentId_idx`,
  RENAME COLUMN `code` TO `course_code`,
  RENAME COLUMN `title` TO `course_name`,
  RENAME COLUMN `departmentId` TO `department_id`,
  RENAME COLUMN `createdAt` TO `created_at`,
  RENAME COLUMN `updatedAt` TO `updated_at`,
  MODIFY COLUMN `course_code` VARCHAR(30) NOT NULL,
  MODIFY COLUMN `course_name` VARCHAR(200) NOT NULL,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD COLUMN `description` TEXT NULL,
  ADD COLUMN `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  ADD CONSTRAINT `courses_course_code_key` UNIQUE (`course_code`),
  ADD INDEX `idx_courses_department_id` (`department_id`),
  ADD INDEX `idx_courses_status` (`status`),
  ADD CONSTRAINT `fk_courses_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `student_profiles`
  DROP FOREIGN KEY `student_profiles_userId_fkey`,
  DROP INDEX `student_profiles_userId_key`,
  DROP INDEX `student_profiles_studentCode_key`,
  RENAME COLUMN `userId` TO `user_id`,
  RENAME COLUMN `studentCode` TO `student_id`,
  RENAME COLUMN `createdAt` TO `created_at`,
  RENAME COLUMN `updatedAt` TO `updated_at`,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD COLUMN `department_id` CHAR(36) NULL,
  ADD COLUMN `enrollment_date` DATE NULL,
  ADD COLUMN `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  DROP COLUMN `displayName`;

ALTER TABLE `lecturer_profiles`
  DROP FOREIGN KEY `lecturer_profiles_userId_fkey`,
  DROP INDEX `lecturer_profiles_userId_key`,
  DROP INDEX `lecturer_profiles_employeeCode_key`,
  RENAME COLUMN `userId` TO `user_id`,
  RENAME COLUMN `employeeCode` TO `employee_id`,
  RENAME COLUMN `createdAt` TO `created_at`,
  RENAME COLUMN `updatedAt` TO `updated_at`,
  MODIFY COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD COLUMN `department_id` CHAR(36) NULL,
  ADD COLUMN `designation` VARCHAR(100) NULL,
  ADD COLUMN `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  DROP COLUMN `displayName`;

INSERT INTO `departments` (`id`, `department_code`, `department_name`, `status`)
SELECT UUID(), '__legacy_unassigned__', 'Unassigned department', 'ACTIVE'
FROM DUAL
WHERE (
    EXISTS (SELECT 1 FROM `student_profiles`)
    OR EXISTS (SELECT 1 FROM `lecturer_profiles`)
  )
  AND NOT EXISTS (
    SELECT 1 FROM `departments` WHERE `department_code` = '__legacy_unassigned__'
  );

UPDATE `student_profiles`
SET `department_id` = (
  SELECT `id` FROM `departments` WHERE `department_code` = '__legacy_unassigned__'
)
WHERE `department_id` IS NULL;

UPDATE `lecturer_profiles`
SET `department_id` = (
  SELECT `id` FROM `departments` WHERE `department_code` = '__legacy_unassigned__'
)
WHERE `department_id` IS NULL;

ALTER TABLE `student_profiles`
  MODIFY COLUMN `department_id` CHAR(36) NOT NULL,
  ADD CONSTRAINT `student_profiles_user_id_key` UNIQUE (`user_id`),
  ADD CONSTRAINT `student_profiles_student_id_key` UNIQUE (`student_id`),
  ADD INDEX `idx_student_department_id` (`department_id`),
  ADD INDEX `idx_student_status` (`status`),
  ADD CONSTRAINT `fk_student_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_student_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `lecturer_profiles`
  MODIFY COLUMN `department_id` CHAR(36) NOT NULL,
  ADD CONSTRAINT `lecturer_profiles_user_id_key` UNIQUE (`user_id`),
  ADD CONSTRAINT `lecturer_profiles_employee_id_key` UNIQUE (`employee_id`),
  ADD INDEX `idx_lecturer_department_id` (`department_id`),
  ADD INDEX `idx_lecturer_status` (`status`),
  ADD CONSTRAINT `fk_lecturer_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_lecturer_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
