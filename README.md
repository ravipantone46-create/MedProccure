<<<<<<< HEAD
# Welcome to my project
=======
# MedPro Procurement Helper
>>>>>>> b80408f (Initial commit)

Full-stack medical procurement application with a React frontend and Java Spring Boot backend.

## Project Structure

```text
medproccure-helper-01/
├── backend/                 # Java Spring Boot REST API
│   ├── src/main/java/       # Controllers, services, models, repositories
│   ├── src/main/resources/  # Spring configuration
│   ├── src/test/java/       # Backend tests
│   ├── API_EXAMPLES.md      # API request examples
│   ├── README.md            # Backend setup notes
│   └── pom.xml
├── frontend/                # Vite + React + TypeScript app
│   ├── public/              # Static frontend assets
│   ├── src/                 # React pages, components, hooks, styles
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## Run The Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Run The Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.

Useful endpoints:

- `GET /api/health`
- `GET /api/products`
- `GET /api/categories`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/contact`

## Development Notes

- Frontend source code now lives entirely inside `frontend/`.
- Backend source code lives entirely inside `backend/`.
- The backend uses MySQL for local development and seeds the product/category data on startup.
- Backend tests use an in-memory H2 database in MySQL compatibility mode.
