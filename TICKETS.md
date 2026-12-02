# Ticket Ledger

## Status

| ID | Title | Status | Blocked by |
|---|---|---|---|
| T-000 | Scaffolding the application | Done (2026-12-02) | — |
| T-001 | Signing in to the agency dashboard | Todo | T-000 |
| T-002 | Creating and viewing short links | Todo | T-000, T-001 |
| T-003 | Redirecting short links and counting clicks | Todo | T-000, T-002 |
| T-004 | Viewing channel click reports | Todo | T-000, T-003 |
| T-005 | Publishing the public demo | Blocked | T-004; hosting provider not chosen |

## T-000 — Scaffolding the application

**Status:** Done — 2026-12-02  
**Blocked by:** —  
**Read first:** [PROJECT.md](./PROJECT.md), [architecture.md](./docs/specs/architecture.md)

**Acceptance criteria**
- [x] Root scripts run the `api/` Express app and `web/` React/Vite app.
- [x] Both apps use JavaScript; `api/` contains Prisma schema and migration setup.
- [x] Linting, formatting, and test commands are configured and pass on the empty scaffold.
- [x] Environment variables are documented in `.env.example`; secrets are not committed.
- [x] A README skeleton explains prerequisites, setup, environment, and available scripts.

## T-001 — Signing in to the agency dashboard

**Status:** Todo  
**Blocked by:** T-000  
**Read first:** [PROJECT.md](./PROJECT.md), [requirements.md](./docs/specs/requirements.md), [architecture.md](./docs/specs/architecture.md)

**Acceptance criteria**
- [ ] An agency user can sign in using the configured single-account credentials.
- [ ] Successful sign-in creates an HTTP-only session cookie; production cookies are secure.
- [ ] Unauthenticated requests cannot access the dashboard; signing out invalidates the session.
- [ ] Invalid credentials produce a clear error without revealing which credential was incorrect.
- [ ] Automated tests cover sign-in, protected access, sign-out, and invalid credentials.

## T-002 — Creating and viewing short links

**Status:** Todo  
**Blocked by:** T-000, T-001  
**Read first:** [PROJECT.md](./PROJECT.md), [requirements.md](./docs/specs/requirements.md), [architecture.md](./docs/specs/architecture.md)

**Acceptance criteria**
- [ ] An authenticated agency user can submit a destination URL, unique editable slug, and channel label in the dashboard.
- [ ] Valid links are persisted through the API and displayed with their short URL and channel.
- [ ] Destinations must use HTTP or HTTPS; invalid fields and slug conflicts are reported clearly.
- [ ] Unauthenticated users cannot create or view managed links.
- [ ] Automated tests cover successful creation, validation, slug conflicts, persistence, and access control.

## T-003 — Redirecting short links and counting clicks

**Status:** Todo  
**Blocked by:** T-000, T-002  
**Read first:** [requirements.md](./docs/specs/requirements.md), [architecture.md](./docs/specs/architecture.md)

**Acceptance criteria**
- [ ] Requesting `/r/:slug` for an existing link redirects to its exact destination, preserving its existing query string and UTM parameters.
- [ ] Each successful redirect atomically increments that link's UTC daily aggregate without storing raw IP addresses or personal data.
- [ ] Unknown slugs return 404 and do not increment any aggregate.
- [ ] Automated tests cover redirect behavior, missing slugs, query preservation, and aggregate increments.

## T-004 — Viewing channel click reports

**Status:** Todo  
**Blocked by:** T-000, T-003  
**Read first:** [requirements.md](./docs/specs/requirements.md), [architecture.md](./docs/specs/architecture.md)

**Acceptance criteria**
- [ ] An authenticated agency user can view click totals grouped by link, channel, and UTC day.
- [ ] Report totals agree with the daily aggregates produced by redirects.
- [ ] The report handles links or days with no clicks without errors.
- [ ] Automated tests cover grouping, totals, empty results, and access control.

## T-005 — Publishing the public demo

**Status:** Blocked  
**Blocked by:** T-004; hosting provider must be selected.
**Read first:** [PROJECT.md](./PROJECT.md), [architecture.md](./docs/specs/architecture.md), README

**Acceptance criteria**
- [ ] The application and PostgreSQL database are deployed to a selected public hosting provider.
- [ ] Required secrets and database configuration are supplied through the provider's environment settings.
- [ ] The deployed dashboard, sign-in flow, link creation, redirects, and click reports work end to end.
- [ ] The public demo URL and deployment instructions are documented in the README.
