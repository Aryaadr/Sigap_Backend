# SIGAP — Backend API

The backend service for SIGAP (Sistem Informasi Pengaduan dan Penanganan Fasilitas Kampus), an academic team project for reporting and handling campus facility issues. It provides the REST API consumed by the web and Flutter mobile clients.

## API modules

- **Auth** — authentication.
- **Users** — user management with student, staff and administrator roles.
- **Categories** — report categories.
- **Reports** — facility reports and report status workflows.
- **Notifications** — reporting and status-update notifications.

The database schema includes users, categories, reports, report-status histories, and notifications. Report statuses include MENUNGGU, DIPROSES, SELESAI and DITOLAK.

## Tech stack

- Node.js, TypeScript and NestJS
- Prisma ORM and PostgreSQL
- Passport and JWT authentication dependencies
- Swagger/OpenAPI documentation
- Vitest

## Project structure

- `src/modules/` — feature modules.
- `src/infrastructure/database/` — database infrastructure.
- `prisma/` — database schema and related files.
- `src/main.ts` — application bootstrap and Swagger configuration.
- `test/` — end-to-end test files.

## Getting started

### Requirements

- Node.js and npm compatible with the dependencies in `package.json`.
- PostgreSQL and access to a dedicated local development database.

```bash
git clone https://github.com/Aryaadr/Sigap_Backend.git
cd Sigap_Backend
npm ci
```

Create a local `.env` file and configure `DATABASE_URL` with your own PostgreSQL connection details. Also inspect the authentication configuration under `src/modules/auth/` for the required local JWT settings. Do not commit actual secrets or reuse production credentials.

Example database connection format (replace the placeholders with local development values):

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/sigap"
PORT=3000
```

Then generate the Prisma client, apply migrations to the empty local database, and start the service:

```bash
npx prisma generate
npx prisma migrate dev
npm run start:dev
```

If demo records are required, inspect the existing Prisma seed configuration before running the seed.

| Resource | Default local URL |
| --- | --- |
| REST API | http://localhost:3000/v1 |
| Swagger API documentation | http://localhost:3000/api/docs |

The port can be changed using the `PORT` environment variable. Refer to the Swagger documentation for exact endpoints and request bodies.

## Development commands

```bash
npm run build
npm run lint
npm run test
npm run test:e2e
```

## Related repositories

- [SIGAP Web Frontend](https://github.com/Aryaadr/Sigap_Frontend)
- [SIGAP Mobile](https://github.com/Aryaadr/Sigap_Mobile)

## Project attribution

SIGAP is a team project. This repository documents the shared backend service; Arya's primary contribution to SIGAP was web and mobile frontend development and integration with this API.
