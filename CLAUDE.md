# Project context

Read README.md, DESIGN.md and docs/CONTENT.md before editing the public site.

- Next.js 16 App Router; React 19; Node 24. Source of versions is package.json/package-lock.json.
- app/page.tsx is server-rendered. Client components: components/showcase/{ContentFlow,CommunityMap,LiveMap,InquiryForm}.tsx.
- Keep the night-and-gold system in DESIGN.md (Bricolage Grotesque + Instrument Sans). No emoji, status pills, fake stats or unsupported product promises.
- The transformation animation is illustrative and based on actual dated posts and the events saved from them. It never calls extraction APIs.
- No database, paid social/API calls or live product mutations belong in this marketing repo. The one exception is the Mapbox map in LiveMap.tsx, lazy-loaded with a public token from NEXT_PUBLIC_MAPBOX_TOKEN.
- Inquiry API: app/api/pilot-signup/route.ts delegates to lib/inquiry.ts. Never log personal submissions or return success on delivery failure. No real emails in tests.
- Production project: taylors-projects-2f99db69/perk-city-site. Never deploy to the similarly named consumer or Engine projects.
- Credentials stay in ignored environment files/Vercel. Never print values. See docs/SETUP.md for required names.
- Run lint, types, unit tests, browser checks and production build; stage production without domain reassignment, then promote the tested deployment.
