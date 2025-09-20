# Casino Platform Scaffold

A production-ready scaffold for an internet casino platform featuring a Rails 7 API backend, a React 18 + TypeScript frontend, Docker-based local development, and Kubernetes deployment assets via Helm.

## Project structure

```
api/        Ruby on Rails 7 API backend (PostgreSQL, Redis, Sidekiq)
frontend/   React 18 + Vite + Tailwind UI client
deploy/     Helm chart for k8s deployments
.github/    CI workflows (backend, frontend, container images, helm)
```

## Prerequisites

- Ruby 3.3.5 (`asdf install` with `.tool-versions` or `rbenv`)
- Node.js 20.17
- PostgreSQL 15+
- Redis 6+
- Docker + Docker Compose (optional but recommended)

## Getting started

```bash
make setup
```

This installs backend gems, prepares the database, and installs frontend dependencies.
The helper automatically installs the Bundler version pinned in `Gemfile.lock` before running `bundle` commands.


### Docker-only workflow

If you prefer not to install Ruby, Node, or Postgres locally you can rely entirely on Docker:

```bash
docker compose build
docker compose run --rm api bundle exec rails db:prepare
docker compose up
```

- Rails API: http://localhost:3000
- Frontend: http://localhost:5173

When you are finished, `docker compose down` stops and removes the containers. The `make docker-up`/`make docker-down` targets are thin wrappers around these commands.

The backend test suite can also be run in containers via `make backend-test-docker` which provisions Ruby 3.3.5 and a temporary Postgres instance on demand.

### Running locally (Rails + Vite)

```bash
# Backend API
cd api
bundle exec rails server

# Frontend client
cd frontend
npm run dev
```

The frontend proxies API requests to `http://localhost:3000` (see `VITE_API_BASE_URL`).

### Docker Compose

```bash
make docker-up   # builds images and starts postgres, redis, api, worker, frontend
make docker-down # stop and remove containers
```

Services:
- Rails API on `http://localhost:3000`
- Frontend on `http://localhost:5173`

## Testing & linting

```bash
make backend-test      # standardrb + rspec
make backend-test-docker # run specs inside ruby:3.3.5 + postgres containers
make frontend-lint     # ESLint
make frontend-test     # vitest unit suite
```

Playwright end-to-end tests run via:

```bash
cd frontend
npx playwright install
npm run e2e
```

## API documentation & observability

- Swagger/OpenAPI generated via `rswag` (`bundle exec rails rswag:specs:swaggerize`).
- Access docs at `/api-docs` in development.
- JSON structured logs via Lograge + request IDs.
- Health endpoints: `/up` (liveness) and `/health` (diagnostics).

## Security & resilience highlights

- Devise + JWT auth with refresh token rotation & CSRF double-submit token.
- Pundit authorization with player/admin roles.
- Rack::Attack throttling, CORS restrictions, strict security headers.
- Responsible gaming primitives (limits, self-exclusion hooks).
- Wallet ledger with idempotent transactions.

## Frontend highlights

- Routing with React Router v7 + protected/admin routes.
- React Query for data fetching, optimistic demos for slots & roulette.
- Tailwind UI components, form validation with React Hook Form + Zod.
- Admin workspace with dashboards, sample metrics, and management stubs.

## Container images

- `api/Dockerfile` – multi-stage build for Rails + Sidekiq.
- `frontend/Dockerfile` – Vite build served by Nginx.
- GitHub Actions workflow (`docker-build.yml`) builds & pushes to GHCR on `main`/tags.

## Kubernetes / Helm

Helm chart located at `deploy/helm/casino` featuring:
- API deployment & service
- Sidekiq worker deployment
- Frontend deployment & service
- Ingress objects (per service)
- ExternalSecret support with fallbacks
- HPA, PodDisruptionBudget, migration job

Validate locally:

```bash
helm lint deploy/helm/casino
helm template casino-dev deploy/helm/casino -f deploy/helm/casino/values-dev.yaml
```

## CI/CD

- `backend-ci.yml`: standardrb + rspec with Postgres/Redis services.
- `frontend-ci.yml`: npm lint/test/build.
- `docker-build.yml`: builds and pushes container images.
- `helm-ci.yml`: lint & template chart for dev/prod values.

## OpenAPI & Postman

- Swagger spec lives under `swagger/v1/swagger.yaml` (served by rswag UI).
- Exportable Postman collection can be generated from the Swagger file.

## Next up

- Hook real persistence for wallet limits and seed self-exclusion flows.
- Implement real API adapters for frontend (games, bets) once endpoints land.
- Expand test coverage (system specs, Playwright journeys, Sidekiq job specs).
- Add monitoring/alerting integration (Prometheus/Grafana) and error reporting wiring (Sentry DSN).
- CI deploy stage (e.g., ArgoCD/GitOps) guarded behind manual approval.
- Secrets management integration (AWS Secrets Manager / HashiCorp Vault) via ExternalSecrets values.
