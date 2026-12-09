# Relationships

| Parent | Child | Cardinality | Foreign key / behavior |
|---|---|---|---|
| `Role` | `User` | One-to-many | `User.roleId → Role.id`; delete restricted |
| `Department` | `Course` | One-to-many | `Course.departmentId → Department.id`; delete restricted |
| `Department` | `StudentProfile` | One-to-many | `StudentProfile.departmentId → Department.id`; delete restricted |
| `Department` | `LecturerProfile` | One-to-many | `LecturerProfile.departmentId → Department.id`; delete restricted |
| `User` | `StudentProfile` | Optional one-to-one | Unique `StudentProfile.userId → User.id`; delete restricted |
| `User` | `LecturerProfile` | Optional one-to-one | Unique `LecturerProfile.userId → User.id`; delete restricted |
| `User` | `Session` | One-to-many | `Session.userId → User.id`; delete cascades |
| `User` | `PasswordResetToken` | One-to-many | `PasswordResetToken.userId → User.id`; delete cascades |

Each user may have at most one student profile and at most one lecturer profile; the schema
does not enforce that every user has exactly one profile or prevent both profile types on a
single user. See the [Prisma schema](../../backend/prisma/schema.prisma).
