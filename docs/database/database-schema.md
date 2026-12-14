# Database schema

The Prisma schema and checked-in migration history are authoritative. The six foundational
tables are `roles`, `users`, `departments`, `courses`, `student_profiles`, and
`lecturer_profiles`. Authentication additionally uses `sessions` and
`password_reset_tokens`. All tables use InnoDB and `utf8mb4`; UUID primary and foreign keys
use `CHAR(36)`. The six foundation tables use MySQL `TIMESTAMP` columns, while the
authentication tables retain Prisma's `DATETIME(3)` fields.

## Foundation tables

| Table | Columns |
|---|---|
| `roles` | `id CHAR(36)` PK; `name VARCHAR(50)` unique; `description VARCHAR(255)` nullable; `created_at TIMESTAMP` |
| `users` | `id CHAR(36)` PK; `role_id CHAR(36)` FK; `email VARCHAR(255)` unique; `password_hash VARCHAR(255)`; `first_name VARCHAR(100)`; `last_name VARCHAR(100)`; `status VARCHAR(20)`; `created_at`, `updated_at TIMESTAMP` |
| `departments` | `id CHAR(36)` PK; `department_code VARCHAR(20)` unique; `department_name VARCHAR(150)`; `description TEXT` nullable; `status VARCHAR(20)`; `created_at`, `updated_at TIMESTAMP` |
| `courses` | `id CHAR(36)` PK; `department_id CHAR(36)` FK; `course_code VARCHAR(30)` unique; `course_name VARCHAR(200)`; `description TEXT` nullable; `status VARCHAR(20)`; `created_at`, `updated_at TIMESTAMP` |
| `student_profiles` | `id CHAR(36)` PK; `user_id CHAR(36)` unique FK; `student_id VARCHAR(50)` unique; `department_id CHAR(36)` FK; `enrollment_date DATE` nullable; `status VARCHAR(20)`; `created_at`, `updated_at TIMESTAMP` |
| `lecturer_profiles` | `id CHAR(36)` PK; `user_id CHAR(36)` unique FK; `employee_id VARCHAR(50)` unique; `department_id CHAR(36)` FK; `designation VARCHAR(100)` nullable; `status VARCHAR(20)`; `created_at`, `updated_at TIMESTAMP` |

Status columns default to `ACTIVE`. The user-management API preserves its boolean `isActive`
contract and maps it to `users.status` (`ACTIVE` / `INACTIVE`). Prisma fields use camelCase
where appropriate and map to the SQL names with `@map`.

## Additional authentication tables

| Table | Columns |
|---|---|
| `sessions` | `id CHAR(36)` PK; `userId CHAR(36)` FK; `expiresAt DATETIME(3)`; `createdAt`, `updatedAt DATETIME(3)` |
| `password_reset_tokens` | `id CHAR(36)` PK; `userId CHAR(36)` FK; `tokenHash CHAR(64)` unique; `expiresAt DATETIME(3)`; `usedAt DATETIME(3)` nullable; `createdAt DATETIME(3)` |

## Indexes and relationships

Foreign-key and lookup indexes cover user role/status/name, department/course status and
department IDs, and student/lecturer department and status. Unique identifiers and foreign-key
delete behavior are detailed in [relationships](./relationships.md).

The fresh-database SQL reference is
[`01_initial_schema.sql`](../../database/sql/01_initial_schema.sql). Seed roles with
[`02_reference_data.sql`](../../database/sql/02_reference_data.sql) and inspect the six
foundation tables with [`03_verification_queries.sql`](../../database/sql/03_verification_queries.sql).
The supplementary authentication DDL is in
[`04_authentication_tables.sql`](../../database/sql/04_authentication_tables.sql).
These SQL files are review/verification artifacts; do not run the full DDL against an
existing Prisma-managed database without an approved migration/reset plan.
