# API overview

## Status and architecture

The API is a separate Next.js App Router application in `backend/`. Route Handlers live below
`backend/src/app/api/`; the versioned API prefix is `/api/v1/`. Health checks, Authentication, and
the User Management reference endpoints have Route Handlers. Other resource directories do not
represent working endpoints.

The health handler queries Prisma directly. User Management demonstrates the route → validation →
service → repository → Prisma flow. See the [backend architecture](../architecture/backend-architecture.md).

```mermaid
flowchart LR
  Browser -->|HTTP /api/v1| Backend["Next.js Route Handler"]
  Backend --> Prisma
  Prisma --> MySQL
```

In local development the backend listens on port 3001. The frontend API base URL is configured
with `NEXT_PUBLIC_API_URL`; see [environment setup](../development/environment-setup.md).

## Implemented endpoint

### Health checks

| Item | Contract |
|---|---|
| `GET /api/v1/health/live` | Check that the API process is running; does not depend on the database |
| `GET /api/v1/health/ready` | Check API availability and execute a read-only `SELECT 1` through Prisma |
| `GET /api/v1/health` | Backward-compatible alias for the readiness check |
| Authentication | Not required |
| Query/path parameters | None |
| Request body | None |
| Liveness success | HTTP 200; JSON success envelope with `data.status = "ok"` and an ISO timestamp |
| Readiness success | HTTP 200; JSON success envelope with `data.status = "ok"` and an ISO timestamp |
| Readiness database failure | HTTP 503; JSON error envelope with message `Database unavailable` |
| Caching | Responses include `Cache-Control: no-store` |

Successful response:

```json
{
  "success": true,
  "message": "Campus360 API is available",
  "data": {
    "status": "ok",
    "timestamp": "2026-01-01T00:00:00.000Z"
  },
  "meta": null
}
```

Database-unavailable response:

```json
{
  "success": false,
  "message": "Database unavailable",
  "data": null,
  "errors": [],
  "meta": null
}
```

The timestamp above is an example of the response shape, not a fixed value. The readiness handler
is implemented in [`route.ts`](../../backend/src/app/api/v1/health/route.ts), with dedicated
[liveness](../../backend/src/app/api/v1/health/live/route.ts) and
[readiness](../../backend/src/app/api/v1/health/ready/route.ts) handlers.

## User Management reference API

The implemented user endpoints and their authorization rules are documented in
[`users.md`](./users.md). They use the service/repository architecture and require an existing
authenticated session.

## Authentication

Login, logout, current-user, and current-permissions endpoints are documented in
[`authentication.md`](./authentication.md).

## Planned APIs

Departments and courses have no API Route Handler implementations yet. Their URL details, request
schemas, and response contracts are **To Be Confirmed**. See the
[departments](./departments.md) and [courses](./courses.md) pages.
