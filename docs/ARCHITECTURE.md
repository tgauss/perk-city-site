# Architecture

## Overview

Perk City's landing page is a single-page Next.js application designed to convert Chamber of Commerce / DMO / Main Street program leads into pilot program signups. The site emphasizes "always-on" messaging — that Perk City runs 95% on autopilot, 24/7/365.

## Stack Rationale

### Next.js 16 with App Router
- **Why**: Server-side rendering for SEO, API routes for form handling, image optimization via `next/image`
- **Config**: Turbopack for fast dev builds, port 3030 to avoid conflicts

### Tailwind CSS v4
- **Why**: Utility-first CSS with new v4 CSS-based configuration (no `tailwind.config.js`)
- **Note**: Config lives in `app/globals.css` via `@import "tailwindcss"`, not a separate config file

### Framer Motion
- **Why**: Scroll-triggered animations, hover effects, and page entrance animations are core to the marketing feel
- **Pattern**: Most sections use the `ScrollReveal` wrapper component; complex animations (Pipeline, Hero) use direct Framer Motion APIs

### Chart.js + react-chartjs-2
- **Why**: One comparison chart showing Perk City traffic vs traditional campaigns. Lightweight, no need for a heavy charting library.

## Component Architecture

```
page.tsx (Server Component)
├── Navbar (Client) — scroll-aware sticky nav
├── HeroSection (Client) — animations + scroll handlers
├── TrustedBy (Client) — scroll reveal
├── Pipeline (Client) — complex animation state machine
├── DemoVideo (Client) — video element + loading state
├── HowItWorks (Client) — scroll reveal
├── WhyNow (Client) — scroll reveal
├── EverybodyWins (Client) — scroll reveal + hover cards
├── ComparisonChart (Client) — Chart.js canvas
├── CampaignLayers (Client) — scroll reveal + hover cards
├── CityDashboard (Client) — scroll reveal + animated counters
├── PilotSignup (Client) — form state + API call
└── Footer (Client) — links
```

All section components are client components (`"use client"`) because they use Framer Motion for animations. The root `page.tsx` is a Server Component that composes them.

## Key Patterns

### ScrollReveal Wrapper
Most sections use `<ScrollReveal>` to fade in on scroll:

```tsx
<ScrollReveal delay={0.2}>
  <div>Content appears when scrolled into view</div>
</ScrollReveal>
```

This uses Framer Motion's `useInView` hook internally. It's the standard way to add entrance animations.

### Responsive Breakpoints
- Mobile-first design using Tailwind's `md:` prefix (768px breakpoint)
- Pipeline animation uses a custom `useIsMobile` hook that checks `window.innerWidth < 768`
- Hero section uses separate `<Image>` elements with `hidden md:block` / `md:hidden` for desktop/mobile images

### Analytics Event Tracking
Import `track` from `@vercel/analytics` and call it in event handlers:

```tsx
import { track } from "@vercel/analytics";

const handleClick = () => {
  track("event_name", { property: "value" });
};
```

Events only fire in production on Vercel. They are silently ignored in development.

## API Route: `/api/pilot-signup`

### Request Flow

```
Browser POST /api/pilot-signup
  │
  ├─→ Validate required fields (400 if missing)
  │
  ├─→ POST to webhook.site (fire-and-forget, catches errors)
  │     └─ Sends: all form fields + fullName + formattedOrgType + timestamp + source
  │
  ├─→ POST to Postmark API (if POSTMARK_API_KEY env var set)
  │     └─ Sends: HTML email + text fallback to NOTIFICATION_EMAIL
  │
  └─→ Return 200 { success: true }
```

### Webhook Payload
The webhook at `https://webhook.site/perk-city-signup` receives:

```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "fullName": "Jane Smith",
  "email": "jane@chamber.org",
  "organization": "Springfield Chamber",
  "organizationType": "chamber",
  "formattedOrgType": "Chamber of Commerce",
  "city": "Springfield",
  "state": "Illinois",
  "message": "...",
  "isWaceMember": true,
  "timestamp": "2026-02-16T...",
  "source": "perk-city-pilot-signup"
}
```

This can be connected to Airtable, Zapier, or any HTTP-triggered automation.

## Fonts

Self-hosted via `next/font` (no external Google Fonts requests):
- **Inter** (`--font-inter`): Body text, UI elements
- **Space Grotesk** (`--font-space-grotesk`): Headings, display text

## Static Assets

All in `public/`:
- `perk-logo-gold.svg` — Brand logo used in navbar and footer
- `Perk-City-Hero-Desktop-Header-Image.webp` — Hero background (desktop)
- `Perk-City-Hero-Mobile-Header-Image.webp` — Hero background (mobile)

## External Services

| Service | Purpose | Config |
|---------|---------|--------|
| Postmark | Email notifications on signup | `POSTMARK_API_KEY` env var |
| Webhook.site | Persistent lead storage | Hardcoded URL in API route |
| Cloudinary | Demo video hosting | Hardcoded URL in DemoVideo component |
| Vercel Analytics | Visitor + event tracking | Auto-configured on Vercel deploy |

## Unused Components

These components exist but are **not rendered** on the page (they were part of earlier iterations):

- `components/sections/AmplifyConnect.tsx`
- `components/sections/CTASection.tsx`
- `components/sections/LaunchRoadmap.tsx`
- `components/sections/SimplicityFlow.tsx`

They can be safely deleted or repurposed. They are not imported in `page.tsx`.
