# Architecture

## Components
- Protected agency dashboard for creating links and viewing reports.
- Link service for validating and storing link records, resolving slugs, and redirecting.
- Analytics storage and reporting for click totals by link, channel, and day.
- React/Vite dashboard and Node.js/Express API.
- PostgreSQL persistence managed through Prisma.
- Assumption: hosting platform is not selected.

## Repository structure
- `api/`: Express application, Prisma schema/migrations, and API tests.
- `web/`: React/Vite dashboard and UI tests.
- Root: shared scripts/configuration, environment example, and README.
- Use JavaScript in both applications.

## Data model
- `ShortLink`: unique slug, destination URL, channel label, and creation time.
- `DailyClickAggregate`: short-link reference, day, and click count.
- No client accounts or raw-IP/personal-data click records.
- Assumption: exact schema and aggregation update strategy will follow the chosen stack.

## Key flows
1. An authenticated agency user creates a link with a destination, slug, and channel.
2. A visitor opens the short URL; the service resolves its slug and redirects to the destination.
3. The redirect contributes to the link's daily click total; the dashboard groups totals by link and channel.

## Assumptions
- A single agency account is configured through environment credentials; no registration or account management.
- Sessions use HTTP-only cookies, with secure cookies in production.
- Daily click aggregates use UTC calendar days.
- Short links use the API host and `/r/:slug` route; custom domains are out of scope.

## Risks
- Slug collisions and invalid destinations need clear handling.
- Aggregate analytics must remain consistent without retaining identifying click data.
- Assumption: deployment and traffic are limited to a portfolio/demo use case.
