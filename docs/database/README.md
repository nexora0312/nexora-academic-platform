# Database documentation

The [Prisma schema](../../backend/prisma/schema.prisma) defines the current eight models. Prisma
migrations are the authoritative mechanism for schema changes; the checked-in history includes
the original schema and the Campus360 foundation update.

| Page | Purpose |
|---|---|
| [Database design](./database-design.md) | Engine, schema authority, and design summary |
| [Database schema](./database-schema.md) | Models, fields, constraints, and indexes |
| [Relationships](./relationships.md) | Foreign-key relationships and delete behavior |
| [Migrations](./migrations.md) | Safe migration workflow and baseline requirements |
| [Database conventions](./database-conventions.md) | Naming and schema rules |

Review the root [`database/README.md`](../../database/README.md) for SQL reference-file notes.
