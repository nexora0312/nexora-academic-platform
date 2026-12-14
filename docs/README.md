# Campus360 documentation

This documentation reflects the repository's current implementation. Planned capabilities and
approved-but-unimplemented design decisions are labeled rather than presented as working features.

| Area | Index |
|---|---|
| Architecture | [Architecture documentation](./architecture/README.md) |
| API | [API documentation](./api/README.md) |
| Database | [Database documentation](./database/README.md) |
| Development | [Development documentation](./development/README.md) |
| Security | [Security documentation](./security/README.md) |
| Approved assumptions and open decisions | [Assumptions](./assumptions.md) |

## Student portal

The authenticated student dashboard is available at `/student`, with screens for
the student profile, enrolled courses, upcoming classes, learning materials,
attendance, and notifications. It currently uses mock data from
`frontend/src/features/student-dashboard/student-dashboard-data.ts`; a typed
integration point is ready for the `/students/me/dashboard` API.

