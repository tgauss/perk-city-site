# Perk City

**Your city, live.** The public platform showcase at **https://www.perk.city/**. A visual introduction for Chambers, destination organizations and community partners, with Boulder Now as the real community example.

This repository is the marketing site. It does not run the Boulder consumer app, owner portal, database or social extraction pipeline.

## Start here

- [DESIGN.md](DESIGN.md): approved editorial system and content boundaries.
- [Architecture](docs/ARCHITECTURE.md): components, interactions and inquiry delivery.
- [Setup and release](docs/SETUP.md): local commands, verification and production project.
- [Content and asset provenance](docs/CONTENT.md): where examples came from and how to update them.

## Develop and verify

Node 24; npm lockfile committed.

```sh
npm ci
npm run dev
# http://localhost:3030
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm run start
```

For browser checks, install Chromium once (`npx playwright install chromium`), start the production build, then run `PERK_URL=http://127.0.0.1:3030 npm run test:browser`.

Tests use synthetic lead data and intercept form delivery. Never send real test inquiries without Taylor's approval. Production credentials are not needed for page development or tests.

## What ships

Server-rendered editorial page, a bounded animated explanation, accessible product tour, captioned owner tutorial, Qrati integration overview and a walkthrough request form. Only three interactive components need client JavaScript. No animation/chart library or live product API is needed for the page.

The walkthrough request uses the existing `/api/pilot-signup` endpoint and Postmark configuration. Success is shown only after provider acceptance. If delivery fails, the visitor keeps their entries and sees a direct email fallback. This is not a durable CRM or a guarantee of inbox delivery.
