# Courses API

## Endpoints

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/courses` | List courses | Authenticated users |
| GET | `/api/v1/courses/:id` | Get course | Authenticated users |
| POST | `/api/v1/courses` | Create course | `SUPER_ADMIN`, `ADMIN` |
| PATCH | `/api/v1/courses/:id` | Update course | `SUPER_ADMIN`, `ADMIN` |
| PATCH | `/api/v1/courses/:id/status` | Update course status | `SUPER_ADMIN`, `ADMIN` |

Mutation requests require a trusted frontend origin and a matching CSRF cookie/header.

## List courses

Supports `page`, `limit`, `search`, `status`, and `departmentId` query parameters.

```http
GET /api/v1/courses?page=1&limit=20&departmentId=<department-uuid>&status=ACTIVE
```

## Create course

```json
{
  "departmentId": "DEPARTMENT-UUID",
  "courseCode": "HNDIT",
  "courseName": "Higher National Diploma in Information Technology",
  "description": "Information Technology Diploma Programme"
}
```

`courseCode`, `courseName`, and `departmentId` are required. The department must exist and the
course code must be unique. New courses are created with `ACTIVE` status.

## Update course

```json
{
  "departmentId": "DEPARTMENT-UUID",
  "courseName": "Higher National Diploma in IT",
  "description": "Updated programme description"
}
```

## Update course status

```json
{
  "status": "INACTIVE"
}
```

`status` must be `ACTIVE` or `INACTIVE`. `isActive` is also accepted as a compatibility boolean.
