# Decisions

MVP scope | Branded short links with editable slugs and channel labels, redirects, and click reports by link/channel/day | Covers the core case-study outcome with a focused MVP.
Users and accounts | One protected LinkLoop workspace; no client accounts or team administration | Keeps the portfolio demo focused on agency reporting.
Click data | Aggregate counts by link, channel, and day; do not retain raw IP addresses or personal data | Supports channel reporting while minimizing collected data.
Stack and deployment | Node.js, Express, PostgreSQL, Prisma, and React/Vite; public deployment target remains open | Uses the user's chosen stack while leaving hosting flexible.
Language | JavaScript | Explicitly selected by the user; Node.js/Express supports JavaScript without requiring TypeScript.
