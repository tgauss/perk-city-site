# Architecture

## Boundaries

This is the Perk City marketing site, not the Boulder application. It is a Next.js App Router page plus one inquiry endpoint. Public product links open https://www.bouldernow.com. There is no Supabase, scraping, extraction, upload or owner mutation in this repository.

## Components

- `app/page.tsx`: server-rendered page and actual product links.
- `app/layout.tsx`: canonical metadata for www.perk.city, self-hosted Instrument Serif/Source Sans 3 and existing Vercel Analytics.
- `app/globals.css`: the DESIGN.md tokens and responsive editorial system.
- `ContentFlow`: one sequence when visible, then stops; pause/resume/replay; static complete explanation under reduced motion or without JS. Illustration only, no provider calls.
- `ProductTour`: keyboard tabs (arrows/Home/End) after hydration; all three panels remain available without JavaScript. A real GET search form points to Boulder Now.
- `InquiryForm`: disabled submit before hydration, explicit POST action, no-JS email fallback. Prevents concurrent submissions, retains entries on failure, does not retry automatically.
- `lib/inquiry.ts`: bounded/type-checked input, honeypot, fixed configured recipient, plain-text Postmark notification with validated ReplyTo. Returns success only when Postmark responds with HTTP success, ErrorCode 0 and a MessageID. Configuration/provider/network failures return 503 with email fallback. No customer PII or provider response bodies logged.

## Delivery semantics

POST `/api/pilot-signup` retains the existing field names: firstName, lastName, email, organization, organizationType, city, state, optional message, isWaceMember and hidden website. It sends one Postmark request with a 12-second deadline. It never sends to the visitor, buys credits, or retries automatically. Provider acceptance is not a guarantee that a mailbox received the message. Ambiguous network failure is surfaced; no durable lead database exists here. A visitor manually retrying after a lost acceptance response could create a duplicate internal notification; client double-click protection is not durable email idempotency.

Form payloads and emails are not analytics properties. The retained `pilot_signup` event includes organization type and WACE boolean only and is emitted after acceptance; analytics errors cannot turn acceptance into an error. Pageviews use the existing Vercel Analytics integration.

## Verification

Unit tests inject a fake delivery function, covering success, missing config, HTTP failures, provider rejection, ambiguous network failure, honeypot and malformed input. Browser checks intercept all form POSTs, test keyboard navigation, reduced motion, no-JS fallbacks, native video playback, responsive overflow and WCAG A/AA via axe.

## Current official API references

- https://nextjs.org/docs/app/api-reference/components/image
- https://nextjs.org/docs/app/api-reference/components/font
- https://react.dev/reference/react/useEffect
- https://react.dev/reference/react/useSyncExternalStore
- https://postmarkapp.com/developer/api/email-api

No invented customer metrics or campaign-comparison chart is shipped. The legacy chart, sample dashboard and retired animation components were removed; their source remains in Git history.
