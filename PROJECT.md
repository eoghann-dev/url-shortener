# LinkLoop URL Shortener

## Overview
- A portfolio case study for LinkLoop, a small email-marketing agency.
- Build branded short links and click analytics so the agency can report channel ROI.

## Problem
- Long UTM links can break in SMS campaigns.
- Clients need to understand which marketing channels drive clicks.

## Users
- LinkLoop staff use one protected agency dashboard; clients do not have accounts.

## Features
- Create short links with editable slugs, destination URLs, and channel labels.
- Redirect visitors to destinations, including destinations with UTM parameters.
- Report clicks by link, channel, and day.

## Tech stack
- JavaScript with Node.js and Express, PostgreSQL with Prisma, and React/Vite.

## Constraints
- Assumption: portfolio/demo-scale traffic and a public deployment on a platform-provided domain.
- Do not retain raw IP addresses or personal data for click reporting.

## MVP
- A single agency workspace, link creation and redirects, and aggregate click reporting.

## Out of scope
- Client accounts, team administration, UTM generation tools, and custom-domain hosting.
