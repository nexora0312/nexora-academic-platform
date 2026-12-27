# API error handling

## Implemented response helpers

`backend/src/lib/api-response.ts` defines a common success envelope and error envelope:

```ts
type ApiSuccess<T, M> = {
  success: true;
  message: string;
  data: T;
  meta: M;
};

type ApiError = {
  success: false;
  message: string;
  errors: unknown[];
  meta: ApiMeta | null;
};
```

Health liveness returns HTTP 200 without accessing the database. Readiness returns the success
shape on HTTP 200 and the error shape with HTTP 503 when its database query fails. See the
[health-check contract](./api-overview.md#health-checks).

`backend/src/server/errors/error-handler.ts` maps `AppError` to its `statusCode` and error list;
other errors become a generic HTTP 500 response and log safe error-name metadata. User Management
Route Handlers call this helper; it is not a globally applied error boundary.

Reusable validation and application errors are provided in:

- `backend/src/server/validators/validation.ts` - Zod body, query, params, UUID,
  email, and pagination helpers.
- `backend/src/server/errors/app-error.ts` - bad request, unauthenticated,
  forbidden, not-found, conflict, validation, rate-limit, and service-unavailable
  error classes.
- `backend/src/server/errors/error-handler.ts` - centralized HTTP mapping,
  Prisma duplicate/foreign-key/service-availability mapping, and safe unexpected
  error logging.

Schema validation returns HTTP 422 with one or more field errors. Malformed JSON
returns HTTP 400. Duplicate Prisma records return HTTP 409, foreign-key failures
return HTTP 422, and database connection failures return HTTP 503.

## Endpoint guidance

Use the shared envelope for future JSON endpoints. Return an appropriate HTTP status as well as
the envelope. Do not send stack traces, SQL details, credentials, or internal exception messages
to clients. Log unexpected server errors without exposing sensitive connection data. Error codes,
field-error structure, and pagination metadata are **To Be Confirmed**.
