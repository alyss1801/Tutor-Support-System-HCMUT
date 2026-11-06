# HCMUT Tutor Support System

A university project for managing tutoring sessions and academic-support workflows for students, tutors, and administrators.

**Stack:** React · Vite · Tailwind CSS · Node.js · Express · PostgreSQL

## Scope

- Session creation, registration, attendance, and tutor pairing.
- Role-based user management and JWT authentication.
- Messaging, resources, feedback, notifications, and report interfaces.

The repository contains [API routes](backend/routes/), a [PostgreSQL schema](backend/database/init.sql), and the React frontend. Individual workflows should be validated against a running database before deployment.

## Local setup

Requires Node.js, npm, and Docker with Compose v2. Run the following commands from the repository root unless a directory change is shown.

```bash
git clone https://github.com/alyss1801/Tutor-Support-System-HCMUT.git
cd Tutor-Support-System-HCMUT
docker compose up -d
```

Compose starts PostgreSQL at `localhost:5433` and pgAdmin at <http://localhost:5051>. The database schema initializes on the first start with an empty volume.

Create `backend/.env` to match the local Compose database:

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_NAME=tutor
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=replace-with-a-local-development-secret
FRONTEND_URL=http://localhost:5173
```

The database credentials above belong to the included local demo configuration.

Start the API:

```bash
cd backend
npm install
npm run seed
npm run dev
```

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

The frontend defaults to `http://localhost:3000/api`, as shown in [frontend/.env.example](frontend/.env.example). Open <http://localhost:5173>.

## Verify

```bash
curl http://localhost:3000/api/health
```

The health endpoint checks database connectivity. For frontend static checks, run `npm run lint` and `npm run build` inside `frontend/`.

## Reference

- [Schema](backend/database/init.sql) and [seed data](backend/database/seed.js).
- [Registration API](docs/API_REGISTRATION.md).
- [Architecture diagrams](diagrams/).

This is a course project with local demo defaults. Review authentication, credentials, uploads, and individual workflows before exposing a deployment. Older setup notes under `docs/` may describe different database ports; the commands above follow the current Compose and server configuration.
