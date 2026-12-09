# Database

Prisma migrations are the authoritative mechanism for schema changes. SQL files under
`sql/` provide reviewable reference and verification scripts and must remain synchronized.
The Prisma schema, migrations, and seed script are located in `backend/prisma/`.

Run `01_initial_schema.sql` and `02_reference_data.sql` for the six-table foundation in a fresh
database, then use `03_verification_queries.sql` to inspect it. The optional
`04_authentication_tables.sql` adds the session and password-reset tables. Do not run the initial
DDL against an existing Prisma-managed database: use the checked-in migration history after
confirming that the database is baselined to the existing initial migration.
