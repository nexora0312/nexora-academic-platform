# Prisma migrations

## Authority and current status

Prisma migrations are the authoritative schema-change mechanism. The checked-in migration
history contains the original schema and a follow-up migration for the Campus360 six-table
foundation. The current schema is documented in
[`backend/prisma/schema.prisma`](../../backend/prisma/schema.prisma); SQL files under
`database/sql/` are reference/verification material, not migration history.

The migration intentionally does not reset or replace the database. Confirm that any existing
database is baselined to the initial migration before deploying the follow-up migration. Do not
run `prisma migrate reset` or `db push` as a substitute.

## Developer workflow

Set `DATABASE_URL` in `backend/.env`, then, from the repository root, create a named migration:

```bash
npm exec --workspace backend -- prisma migrate dev --schema prisma/schema.prisma --name descriptive_change
```

Review the generated SQL and schema diff, keep the migration directory in version control, and
validate/generate the client:

```bash
npm run prisma:validate
npm run prisma:generate
```

For a deployment pipeline, apply checked-in migrations without creating new ones:

```bash
npm exec --workspace backend -- prisma migrate deploy --schema prisma/schema.prisma
```

These are documented Prisma commands; no migration script is currently defined in the package
manifests. Database deployment and the initial baseline remain **To Be Confirmed**.
