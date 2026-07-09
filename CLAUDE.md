# CLAUDE.md - Context for AI Assistants

## What is this project?

Perk City landing page and pilot program signup site. It's a marketing/lead-gen site for a local discovery platform that turns business social media posts into an always-on city guide.

## Tech Stack

- **Next.js 16.1.6** with App Router (not Pages Router)
- **React 19** with TypeScript
- **Tailwind CSS v4** — CSS-based config in `globals.css`, NOT `tailwind.config.js`
- **Framer Motion 12** for all animations
- **Chart.js** with react-chartjs-2 for one chart
- **Lucide React** for icons
- **Vercel Analytics** for tracking

## Important Conventions

- All section components are client components (`"use client"`) because they use Framer Motion
- The root `page.tsx` is a Server Component that composes sections
- Use `ScrollReveal` wrapper for standard scroll-triggered entrance animations
- Responsive breakpoint is `md:` (768px). Mobile-first approach.
- Pipeline animation uses `useIsMobile` hook, not CSS media queries, because animation direction changes
- Dev server runs on **port 3030** (configured in package.json)
- Fonts are self-hosted via `next/font` (Inter + Space Grotesk)

## File Locations

- **Main page composition**: `app/page.tsx`
- **API route for form**: `app/api/pilot-signup/route.ts`
- **Shared data/constants**: `lib/constants.ts`
- **Reusable UI**: `components/ui/ScrollReveal.tsx`, `components/ui/AnimatedCard.tsx`
- **Environment vars**: `.env.local` (copy from `.env.example`)

## External Service URLs

- **Cloudinary video**: `https://res.cloudinary.com/basis/video/upload/v1771004369/Perk%20City/Perk_City_-_Discover_Local.mp4`
- **Postmark API**: `https://api.postmarkapp.com/email` — leads are delivered here (email to NOTIFICATION_EMAIL)

Note: the old hardcoded `webhook.site` lead sink was removed (it leaked applicant PII to a public inspection tool). The form now includes a honeypot field (`website`) that the API drops silently when filled.

## Unused Components

These exist but are NOT imported in `page.tsx`:
- `components/sections/AmplifyConnect.tsx`
- `components/sections/CTASection.tsx`
- `components/sections/LaunchRoadmap.tsx`
- `components/sections/SimplicityFlow.tsx`

## Common Gotchas

1. **Framer Motion `ease` type errors**: Use `"easeOut" as const` instead of numeric arrays
2. **Tailwind v4**: No `tailwind.config.js`. Custom styles go in `globals.css`
3. **Images are case-sensitive** on Vercel (Linux). Match filenames exactly.
4. **Form has first/last name fields** (not a single name field)
5. **Navbar is hidden initially** — appears after 150px scroll via Framer Motion transforms

## Build & Test

```bash
npm run dev      # Dev server on localhost:3030
npm run build    # Production build (use to verify no errors)
npm run lint     # ESLint
```

## Messaging Guidelines

The site emphasizes:
- **"95% Autopilot"** — the platform does the work automatically
- **"Always-on"** — not campaign-dependent, runs 24/7/365
- **"Living guide"** — constantly updated from real business posts
- **WACE Members** get priority access (Western Association of Chamber Executives)
- Target audience: Chambers of Commerce, DMOs/CVBs, Main Street programs
