# API v1

Versioned Route Handlers live beneath this directory and are exposed under `/api/v1/`. Define
endpoints only in `route.ts` files, using the Web `Request`/`Response` APIs supported by Next.js.
Unsupported HTTP methods receive Next.js's `405 Method Not Allowed` response.

## Request flow

Keep handlers focused on boundary work:

1. Authenticate and authorize protected requests using server-side helpers.
2. Validate path, query, and JSON body input with schemas in `src/server/validators/`.
3. Delegate business rules to `src/server/services/`.
4. Perform Prisma access through `src/server/repositories/`.
5. Return the shared envelope from `src/lib/api-response.ts`; map exceptions with
   `handleApiError` from `src/server/errors/error-handler.ts`.

Use HTTP 200 for successful reads/updates, 201 for creation, 204 for successful responses without
a body, and the documented 4xx/5xx status for errors. Success JSON uses
`{ success: true, message, data, meta }`; error JSON uses
`{ success: false, message, errors, meta }`. Validation errors currently use HTTP 400 to preserve
the existing API contract; use `AppError` for other documented statuses.

## Security

Prisma and database credentials are backend-only. Keep Prisma queries parameterized through the
Prisma Client, never return credential/session internals, and do not expose stack traces or
database errors in API responses. Protect each route at its boundary; CORS is not authentication
or a complete CSRF defense.

Only health, authentication, and User Management handlers currently have endpoint contracts.
Department and course APIs remain unimplemented until their request, response, and authorization
requirements are approved.
