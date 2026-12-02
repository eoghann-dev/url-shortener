# LinkLoop URL Shortener

Portfolio case study: help a small email-marketing agency share long campaign links and understand which channels drive clicks.

<!-- TODO: add screenshot/GIF -->

## Problem

Long UTM links can break in SMS campaigns, and LinkLoop needs a way to report which channels drive client clicks.

## Current status

Scaffolding is in progress. No user-facing product features are marked Done yet.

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
npm install
npm install --prefix api
npm install --prefix web
```

### Database

Copy `api/.env.example` to `api/.env` and set `DATABASE_URL` to your local PostgreSQL connection. Keep the real `.env` file private.

After defining a model in the Prisma schema, create and apply a migration:

```bash
npm --prefix api run db:migrate -- --name init
```

### Run

Start the API and web development servers together from the repository root:

```bash
npm run dev
```

To start only the API:

```bash
npm --prefix api run dev
```

To start only the web app:

```bash
npm --prefix web run dev
```

### Quality checks

Run linting from the repository root:

```bash
npm run lint
```

Run tests and formatting checks in each app:

```bash
npm --prefix api test
npm --prefix api run format:check
npm --prefix web test
npm --prefix web run format:check
```

Format files with `npm --prefix api run format` or `npm --prefix web run format`.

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
