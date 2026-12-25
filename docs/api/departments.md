# Departments API

## Endpoints

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/departments` | List departments | Authenticated users |
| GET | `/api/v1/departments/:id` | Get department | Authenticated users |
| POST | `/api/v1/departments` | Create department | `SUPER_ADMIN`, `ADMIN` |
| PATCH | `/api/v1/departments/:id` | Update department | `SUPER_ADMIN`, `ADMIN` |
| PATCH | `/api/v1/departments/:id/status` | Update department status | `SUPER_ADMIN`, `ADMIN` |

Mutation requests require a trusted frontend origin and a matching CSRF cookie/header.

## List departments

Supports `page`, `limit`, `search`, and `status` query parameters.

```http
GET /api/v1/departments?page=1&limit=20&search=information&status=ACTIVE
```

## Create department

```json
{
  "departmentCode": "IT",
  "departmentName": "Information Technology",
  "description": "Information Technology Department"
}
```

`departmentCode` and `departmentName` are required. Codes must be unique. The server creates
new departments with `ACTIVE` status.

## Update department

```json
{
  "departmentName": "Information Technology",
  "description": "Updated department description"
}
```

## Update department status

```json
{
  "status": "INACTIVE"
}
```

`status` must be `ACTIVE` or `INACTIVE`. `isActive` is also accepted as a compatibility boolean.
