# Changelog

## 2026-12-11

- Rebuilt perk.city with the Local Editorial Showcase direction: real Boulder imagery, readable product examples, official Chamber/Qrati marks and an owner walkthrough.
- Replaced the old synthetic transformation with a bounded, accessible real-post explanation. Removed fake analytics, retention comparisons, obsolete wallet promises, emoji and generic status badges.
- Preserved inquiry endpoint/configuration, fixed false success on delivery failure, removed personal-data logging, validated typed/bounded input and prevented pre-hydration GET submissions.
- Corrected canonical/social metadata to www.perk.city. Added current maintainer/design/content documentation and zero-email tests.
- Updated Next.js and dependency patches; removed unused animation/chart libraries and retired components. Prior versions remain in Git history.

## Previous releases

All notable changes to the Perk City landing page.

## [0.1.0] - 2026-02-16

### Added

**Core Site**

- Next.js 16.1.6 app with App Router and Turbopack
- React 19 with TypeScript
- Tailwind CSS v4 with CSS-based configuration
- Self-hosted Google Fonts (Inter, Space Grotesk) via `next/font`

**Hero Section**

- Full-bleed hero with responsive background images (separate desktop/mobile optimized WebP)
- Gradient overlays tuned for text readability on each breakpoint
- "95% Autopilot" badge, headline, subheadline with staggered entrance animations
- Two CTAs: "Join the Pilot Program" (scrolls to form) and "See It In Action" (scrolls to demo)
- Reduced height to `min-h-[75vh]` mobile / `min-h-[85vh]` desktop per user feedback

**Navigation**

- Sticky navbar hidden on initial load, slides in after 150px scroll
- Perk City gold logo (SVG)
- Desktop nav links: See It, How It Works, Reporting
- "Join Pilot" CTA button

**Pipeline Animation (365 Days of Local Discovery)**

- Animated content transformation: social posts → AI engine → clean directory listings
- Responsive direction: vertical (top-to-bottom) on mobile, horizontal (left-to-right) on desktop
- Three-phase animation cycle with staggered card reveals
- Custom `useIsMobile` hook for breakpoint detection

**Demo Video**

- Phone mockup frame with Cloudinary-hosted video
- Autoplay, muted, loop, playsInline
- Loading spinner state
- Video URL: Cloudinary (Perk City - Discover Local)

**Content Sections**

- **TrustedBy**: Social proof bar with placeholder org logos
- **HowItWorks**: 3-step process (Collect → Organize → Activate)
- **WhyNow**: Problem/solution comparison — "promotions end, traffic stops" vs always-on
- **EverybodyWins**: Stakeholder benefit cards (Chambers, Businesses, Locals/Visitors)
- **ComparisonChart**: Chart.js traffic comparison — green (Perk City) vs red (traditional campaigns)
- **CampaignLayers**: Restaurant Week, Ale Trails, Scavenger Hunts cards
- **CityDashboard**: Reporting dashboard preview with animated metrics

**Pilot Signup Form**

- Fields: first name, last name, email, organization, organization type (select), city, state, message, WACE member checkbox
- WACE member gets highlighted styling and priority access messaging
- Success confirmation state with animation
- Left-side copy with benefits: priority onboarding, founding partner pricing, direct input on features

**API Route (`/api/pilot-signup`)**

- Server-side form validation
- Webhook.site integration: sends full submission to `https://webhook.site/perk-city-signup` for lead storage and Airtable/Zapier connection
- Postmark email integration: sends formatted HTML + plaintext email notifications
- Graceful fallback: logs to console if Postmark not configured

**Footer**

- Perk City gold logo
- Platform links (How It Works, See Demo, City Dashboard)
- Get Started links (Join Pilot Program, Contact Us mailto)
- Copyright with dynamic year

**Analytics**

- Vercel Analytics (`@vercel/analytics`) for visitor tracking
- Custom event tracking:
  - `cta_click` on hero "Join Pilot" button
  - `cta_click` on hero "See It In Action" button
  - `cta_click` on navbar "Join Pilot" button
  - `pilot_signup` on successful form submission (includes org type, WACE status, location)

**SEO & Social Sharing**

- OpenGraph metadata with Cloudinary image
- Twitter card (summary_large_image)
- Keyword meta tags for local discovery, chambers, DMOs

**UI Components**

- `ScrollReveal`: Reusable Framer Motion scroll-triggered fade-in wrapper
- `AnimatedCard`: Hover-animated card with customizable styling
- `FeedCard`: Social feed card for pipeline animation
- `PhoneMockup`: Phone frame component

**Infrastructure**

- `.env.example` with documented variable template
- `.gitignore` configured for Next.js
- GitHub repo: `tgauss/perk-city-site`
- Dev server runs on port 3030 (avoids conflicts)

### Fixed

- Framer Motion TypeScript errors: `ease` array type resolved with `"easeOut" as const`
- Pipeline animation layout: cards centered correctly with percentage-based positioning
- Broken footer links: removed references to non-existent sections, updated to valid anchors
- Removed "Civic OS" branding per user request

### Changed

- Comparison chart: Perk City line changed from orange to green (#22c55e) for growth symbolism
- Form: single "name" field split into separate "first name" and "last name" fields
- Footer description updated to match "always-on living guide" messaging

## 2026-12-11 — Visual community showcase

- Lead with “Your city, live.” and a community-neutral Perk City story; consolidate Boulder identity into case-study attribution.
- Add a prominent map preview with an opt-in real interactive map, denied location access, close/focus controls and an external fallback.
- Show guide, search and calendar product examples together; remove retired tab/proof-strip CSS.
- Update browser coverage for map activation, search, zoom, focus restoration and no-JS fallback.
