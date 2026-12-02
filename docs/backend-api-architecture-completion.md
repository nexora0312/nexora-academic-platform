wwwwwww# Backend API architecture completion

Completed the backend architecture foundation in `backend/`:

- Kept versioned Next.js Route Handlers under `/api/v1/`.
- Preserved the existing service, repository, Zod validator, error, and authentication layers.
- Marked Prisma as server-only and disabled development query logging to avoid logging SQL values.
- Standardized shared success and error response defaults and aligned the API response types.
- Documented route flow, status/envelope conventions, and backend security expectations in
  `backend/src/app/api/v1/README.md`.

The existing health, authentication, and User Management routes remain the implemented examples.
Department and course endpoints were not added because their contracts are still marked as
unconfirmed in the API documentation.

Verification: backend typecheck, targeted ESLint, and production build pass. The existing
`tests/unit/services/api-response.test.ts` still expects the previous error envelope's
`data: null`; that assertion now fails because the requested envelope omits `data`.
