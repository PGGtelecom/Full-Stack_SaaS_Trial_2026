# Full-Stack SaaS Architecture 2026 🚀

Welcome to the ultimate repository boilerplate for modern Full-Stack SaaS applications built with 2026 standards. This repository provides a robust, scalable, and developer-friendly foundation for your next big project.

It features a clear separation of concerns, modern dependency management, robust CI/CD pipelines, and a feature-sliced backend architecture paired with a heavily optimized Next.js App Router frontend.

## 🌟 Key Features

* **Monorepo Structure:** Keep backend, frontend, and infrastructure configuration in one place while maintaining clean separation.
* **Modern Backend (Python):** Powered by FastAPI, SQLAlchemy + Alembic, and Celery, managed securely by `uv`. Feature-based structure for maximum scalability.
* **Modern Frontend (Next.js):** Utilizing the Next.js App Router, structured with a domain-driven layout, styled with Tailwind CSS, components managed via `components.json` (Shadcn UI), and linted/formatted at lightning speed with Biome.
* **Containerized & Orchestrated:** Full local environment setup using Docker Compose.
* **Developer Experience (DX):** Unified `Makefile` commands, Git hooks via Husky, and strict CI/CD with GitHub Actions.

---

## 📂 Repository Structure Deep Dive

### Root Files
* `Makefile`: The central command hub. Use this for standard operations like `make up`, `make down`, `make test`, or `make lint`.
* `docker-compose.yml` & `docker-compose.override.yml`: Orchestrates the local development environment, spinning up the frontend, backend APIs, worker nodes, and databases (PostgreSQL, Redis).
* `.github/`: Contains automated workflows for CI (linting, testing on PRs via `ci.yml`), CD (`deploy.yml`), and automated dependency updates via Dependabot.
* `.husky/`: Pre-commit and pre-push hooks to ensure code quality before it hits the repository.

---

### `/backend`
The Python backend is designed for high performance and maintainability, utilizing FastAPI for the API layer and Celery for background processing.

* **`pyproject.toml` & `uv.lock`**: Dependency management using `uv`, the extremely fast Python package and project manager.
* **`alembic.ini` & `alembic/`**: Database migration configuration and generated revision scripts.
* **`src/`**: The core application code.
  * **`main.py`**: The application entry point, FastAPI instance initialization, and global middleware/router registration.
  * **`core/`**: Core infrastructure configurations. Contains settings (`config.py`), database session management (`db.py`), centralized error handling (`exceptions.py`), structured logging (`logging.py`), and authentication/hashing utilities (`security.py`).
  * **`common/`**: Reusable modules not tied to a specific feature domain, such as `pagination.py` and the `email/` client setup.
  * **`features/`**: The heart of the backend. Code is grouped by domain/feature rather than by technical concern. This prevents giant, unmaintainable monolithic files.
    * Each feature (e.g., `auth/`, `users/`, `subscriptions/`) contains its own:
      * `router.py`: FastAPI route definitions for this specific domain.
      * `schemas.py`: Pydantic models for request validation and response serialization.
      * `service.py`: Business logic and database operations.
      * `models.py`: SQLAlchemy declarative models (where applicable).
  * **`worker/`**: Background job processing setup.
    * `celery_app.py`: Celery instance configuration and message broker connection.
    * `tasks.py`: Definitions of background tasks (e.g., sending emails, processing payments).
* **`tests/`**: Pytest suite containing both `unit/` and `integration/` tests. `conftest.py` holds shared fixtures like database test sessions and test clients.

---

### `/frontend`
A modern Next.js application designed for performance, SEO, and extreme developer velocity.

* **`package.json` & `pnpm-lock.yaml`**: Uses `pnpm` for fast, efficient dependency management.
* **`biome.json`**: Blazing fast formatting and linting configuration via Biome, replacing the legacy Prettier/ESLint stack.
* **`components.json`**: Configuration for CLI-managed UI components (typically shadcn/ui).
* **`src/`**: All frontend source code.
  * **`app/`**: Next.js App Router structure, utilizing Route Groups `(...)` to separate layouts without affecting the URL path.
    * `(auth)/`: Routes and layouts specifically for authentication (`/login`, `/register`).
    * `(dashboard)/`: Secure, authenticated application area with its own layout.
    * `(marketing)/`: Public-facing landing pages and pricing layouts.
    * `api/`: Next.js Route Handlers (e.g., NextAuth/Auth.js endpoints).
    * `globals.css`: Global stylesheet, including Tailwind CSS directives and CSS variables.
  * **`api-client/`**: Typed wrappers around `fetch` or Axios for communicating with the backend API, ensuring end-to-end type safety (`types.ts`).
  * **`components/`**: Reusable React components.
    * `ui/`: Primitive, reusable building blocks (buttons, inputs, dialogs) often generated by tools like shadcn/ui.
    * `forms/`: Complex form compositions.
    * `layout/`: Reusable layout shells (Navbars, Footers, Sidebars).
  * **`hooks/`**: Custom React hooks (e.g., `use-debounce.ts`, `use-media-query.ts`).
  * **`lib/`**: Utility functions (`utils.ts`), global constants (`constants.ts`), and global state management (`stores/` like Zustand or Jotai).
  * **`server/`**: Next.js Server Actions (`*.actions.ts`) for executing secure server-side logic directly from React components without building dedicated API routes.

---

## 🛠️ Getting Started (Local Development)

*(Replace with actual setup commands)*

```bash
# 1. Clone the repository
git clone <repo-url>

# 2. Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Start the entire stack
make up
```

## 📜 Conventions
- **Strict Typing:** Both Python and TypeScript must be strictly typed. Avoid `Any` or `any`.
- **Feature Slicing:** Always place new backend logic within its specific `feature/` folder.
- **Server Actions first:** In the frontend, prefer Server Actions (`src/server/`) for data mutations before reaching for traditional API routes.



# Repository structure original-general declaration #

my_ultimate_saas/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Runs tests and linting on PRs
│   │   └── deploy.yml          # Builds and pushes Docker images to your registry
│   └── dependabot.yml          # Automated dependency updates
│
├── .husky/                     # Pre-commit hooks (runs formatting/linting before you commit)
├── Makefile                    # (Or Taskfile.yaml) Shortcuts: e.g., `make up`, `make migrate`
├── docker-compose.yml          # Local infrastructure (PostgreSQL, Redis)
├── docker-compose.override.yml # Local-only volume mounts and hot-reloading configs
└── .gitignore                  # Root gitignore
│
├── backend/                    # === FASTAPI (PYTHON 3.13) ===
│   ├── .env.example            # Template for backend environment variables
│   ├── Dockerfile              # Multi-stage Dockerfile for production
│   ├── Dockerfile.dev          # Dev Dockerfile with hot-reloading (uvicorn --reload)
│   ├── pyproject.toml          # `uv` configuration, dependencies, and script definitions
│   ├── uv.lock                 # Deterministic dependency lockfile
│   ├── alembic.ini             # Alembic migration configuration
│   │
│   ├── alembic/                
│   │   ├── env.py              # Loads SQLAlchemy metadata for auto-generating migrations
│   │   └── versions/           # Generated migration scripts (e.g., 1234_create_users_table.py)
│   │
│   ├── tests/                  # Pytest directory
│   │   ├── conftest.py         # Global test fixtures (mock DB, test client)
│   │   ├── unit/               # Fast, isolated function tests
│   │   └── integration/        # Slower tests hitting the test database
│   │
│   └── src/                    # Backend Source Root
│       ├── main.py             # FastAPI app initialization, CORS, global exception handlers
│       │
│       ├── core/               # System-wide infrastructure
│       │   ├── config.py       # Pydantic BaseSettings (loads .env safely)
│       │   ├── db.py           # SQLAlchemy async engine and session factory
│       │   ├── security.py     # Password hashing (Argon2), JWT encoding/decoding
│       │   ├── logging.py      # Structured JSON logging (e.g., using structlog)
│       │   └── exceptions.py   # Custom HTTP exceptions (e.g., ResourceNotFoundException)
│       │
│       ├── worker/             # Background Tasks (Celery or ARQ + Redis)
│       │   ├── celery_app.py   # Worker initialization
│       │   └── tasks.py        # Async tasks (e.g., send_welcome_email)
│       │
│       ├── common/             # Shared utilities across domains
│       │   ├── email/          # Email formatting and sending (Resend SDK)
│       │   └── pagination.py   # Shared logic for paginating database queries
│       │
│       └── features/           # Vertical Slices (Domain-Driven)
│           ├── auth/
│           │   ├── router.py   # POST /login, POST /refresh
│           │   ├── schemas.py  # Token response, Login Request payload
│           │   └── service.py  # Token generation logic
│           │
│           ├── users/
│           │   ├── router.py   # GET /users/me, PATCH /users/me
│           │   ├── models.py   # SQLAlchemy `User` class (The database table)
│           │   ├── schemas.py  # UserCreate, UserResponse schemas
│           │   └── service.py  # Database CRUD operations for users
│           │
│           └── subscriptions/  # Stripe/Billing logic
│               ├── router.py   # POST /webhooks/stripe, POST /checkout
│               ├── models.py   # SQLAlchemy `Subscription` class
│               ├── schemas.py  # SubscriptionResponse schema
│               └── service.py  # Logic to communicate with Stripe SDK
│
└── frontend/                   # === NEXT.JS 15 + REACT 19 ===
    ├── .env.example            # Template for frontend environment variables
    ├── Dockerfile              # Multi-stage build for Next.js standalone output
    ├── package.json            # Managed by `pnpm`
    ├── pnpm-lock.yaml          
    ├── next.config.mjs         # Next.js configuration (redirects, image domains)
    ├── tsconfig.json           # Strict TypeScript configuration
    ├── components.json         # CLI config for UI components (like shadcn/ui)
    ├── biome.json              # (Or eslint/prettier config) Fast linting and formatting
    │
    └── src/                    # Frontend Source Root
        ├── app/                # Next.js App Router root
        │   ├── layout.tsx      # Root layout (HTML, Body, ThemeProvider, ToastProvider)
        │   ├── globals.css     # Tailwind v4 configuration and global CSS variables
        │   │
        │   ├── (marketing)/    # Route Group: Public pages (No layout folder nesting)
        │   │   ├── page.tsx    # Landing page (/)
        │   │   ├── pricing/page.tsx
        │   │   └── layout.tsx  # Marketing shell (Header, Footer)
        │   │
        │   ├── (auth)/         # Route Group: Authentication
        │   │   ├── login/page.tsx
        │   │   ├── register/page.tsx
        │   │   └── layout.tsx  # Auth shell (Centered forms, no navigation)
        │   │
        │   ├── (dashboard)/    # Route Group: The SaaS App (Protected)
        │   │   ├── page.tsx    # Dashboard home (/dashboard)
        │   │   ├── settings/page.tsx
        │   │   └── layout.tsx  # App shell (Sidebar, Top Navbar, User Profile drop-down)
        │   │
        │   └── api/            # Route Handlers (Only for frontend-specific logic)
        │       └── auth/       # e.g., Setting HttpOnly cookies after logging in
        │
        ├── components/         # React Components
        │   ├── ui/             # Reusable atomic UI (Button, Input, Dialog, Table)
        │   ├── layout/         # Shared layout pieces (Sidebar, Navbar, Footer)
        │   └── forms/          # Reusable form components with validation
        │
        ├── server/             # React 19 Server Actions
        │   ├── auth.actions.ts # Code that runs on the server to handle login forms
        │   └── user.actions.ts # Code that updates user profile settings securely
        │
        ├── lib/                # Pure utility functions
        │   ├── utils.ts        # Tailwind class merging (cn utility)
        │   ├── constants.ts    # Magic strings, public keys
        │   └── stores/         # Client-side state management (Zustand or React Context)
        │
        ├── hooks/              # Custom React hooks
        │   ├── use-media-query.ts
        │   └── use-debounce.ts
        │
        └── api-client/         # Auto-Generated API Layer (DO NOT EDIT MANUALLY)
            ├── index.ts        # Fetches generated by OpenAPI/Orval
            └── types.ts        # TypeScript interfaces generated from Python Pydantic schemas


