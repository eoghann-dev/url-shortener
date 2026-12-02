# LinkLoop URL Shortener

Portfolio case study: help a small email-marketing agency share long campaign links and understand which channels drive clicks.

<!-- TODO: add screenshot/GIF -->

## Problem

Long UTM links can break in SMS campaigns, and LinkLoop needs a way to report which channels drive client clicks.

## Current status

No product feature tickets are marked Done yet.

## Tech stack

- JavaScript, Node.js, and Express
- React and Vite
- PostgreSQL and Prisma
- Vitest, ESLint, and Prettier

## Getting started

### Prerequisites

- Node.js and npm
- A local PostgreSQL server

### Install

```bash
npm install --prefix api
npm install --prefix web
```

### Database

Copy `api/.env.example` to `api/.env` and set `DATABASE_URL` to your local PostgreSQL connection. Keep the real `.env` file private.

To create and apply a Prisma migration after defining a model:

```bash
cd api
npm run db:migrate -- --name init
```

### Run

Start the web development server:

```bash
cd web
npm run dev
```

The API does not yet have a development/start script.

### Quality checks

Run these from `api/` or `web/`:

```bash
npm run lint
npm test
npm run format
npm run format:check
```

There are no test files yet; the current test command runs `vitest run`.

## Project structure

```text
api/          Express API and Prisma
web/          React/Vite dashboard
docs/specs/   Requirements, architecture, and decisions
```

## Architecture

The planned system has a React/Vite agency dashboard, an Express API, and PostgreSQL persistence managed with Prisma. See the [requirements](./docs/specs/requirements.md), [architecture](./docs/specs/architecture.md), and [decisions](./docs/specs/decisions.md).

## Roadmap

- Scaffold the applications and development tooling.
- Add agency sign-in.
- Create and view short links.
- Redirect short links and count daily clicks.
- View click reports grouped by link and channel.
- Publish a public demo (hosting provider not chosen).
