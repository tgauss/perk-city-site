# Setup and release

## Local development

Use Node 24 and `npm ci`. `npm run dev` serves port 3030. No credentials are needed to render the page or run tests. The unit tests inject their own delivery function and cannot send email. The browser suite mocks every inquiry POST.

Optional ignored `.env.local` keys for an explicitly approved live inquiry test:

- POSTMARK_API_KEY: Postmark server token.
- NOTIFICATION_EMAIL: the monitored team inbox.
- FROM_EMAIL: verified Postmark sender.

- NEXT_PUBLIC_MAPBOX_TOKEN: a public Mapbox token (pk.*) for the simulated live map. It ships to the browser by design, so restrict it to the perk.city URLs in the Mapbox account. Without it the section shows the activity feed with no map. Set it in Vercel for production. The map loads only when the section scrolls into view; each load counts against the Mapbox plan.

Never print values or commit .env files. Without any of these keys, delivery returns 503 and the UI offers Taylor's email. There is no webhook.site fallback and submissions are never dumped into logs.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm start
# separate terminal; first install the browser with npx playwright install chromium
PERK_URL=http://127.0.0.1:3030 npm run test:browser
```

Review screenshots at 360/390/430/768/1024/1440px. Test animation pause/resume/reduced motion, all visible product examples and keyboard focus, search destination, video/captions, form failure and success with mocked responses, and disabled pre-hydration submit. Run `PERK_URL=http://127.0.0.1:3030 npm run test:map` separately for the real public map: activation, search, zoom, disabled geolocation, close and focus restoration. This read-only check requires network access; other browser checks leave the external map unloaded. Do not send a real test email by accident.

## Production

- GitHub: https://github.com/tgauss/perk-city-site
- Vercel team: taylors-projects-2f99db69 (team_JKQC2rkRfGtrDEwVchc2u8vo).
- Project: perk-city-site (prj_ObYbJO3peh6TMX7kv6iSNs1arGn3).
- Root directory: repository root (`.`). Node 24. Next.js preset.
- Domains: www.perk.city and perk.city.

Before release, record the active deployment via `vercel inspect https://www.perk.city --scope taylors-projects-2f99db69`. Link this existing project only, never create another.

Stage a tested production build without assigning domains:

```sh
vercel deploy --prod --skip-domain --yes --scope taylors-projects-2f99db69
```

Verify the staged HTML, assets and metadata, then `vercel promote DEPLOYMENT_ID --yes --scope taylors-projects-2f99db69`. Use `vercel curl` for protected staged URLs. Record the Git SHA, new deployment and prior deployment in release evidence. Rollback: `vercel rollback PRIOR_DEPLOYMENT_ID --yes --scope taylors-projects-2f99db69`.

A Git push to the configured production branch may auto-deploy. Keep main pointing at the verified release; do not push unverified intermediate commits there. Existing Boulder Now deployments and databases are unrelated to this release.
