# Perk City - Landing Page & Pilot Signup

An always-on local discovery platform that turns what businesses already post into a living city guide. Built with Next.js 16, Framer Motion, and Tailwind CSS v4.

**Live repo:** [github.com/tgauss/perk-city-site](https://github.com/tgauss/perk-city-site)

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Then edit .env.local with your real keys

# Run development server
npm run dev
# Opens at http://localhost:3030
```

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.1.6 | App Router, API routes, SSR |
| React | 19.2.3 | UI framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling (CSS-based config) |
| Framer Motion | 12.x | Scroll reveals, hover effects, animations |
| Chart.js | 4.x | Traffic comparison chart |
| Lucide React | 0.563 | Icon library |
| Vercel Analytics | 1.x | Visitor tracking & custom events |

## Project Structure

```
perk-city-next/
├── app/
│   ├── api/
│   │   └── pilot-signup/
│   │       └── route.ts          # Form submission API (Postmark + webhook.site)
│   ├── globals.css               # Tailwind imports, custom animations
│   ├── layout.tsx                # Root layout, fonts, metadata, analytics
│   └── page.tsx                  # Main page (section composition)
├── components/
│   ├── hero/
│   │   ├── HeroSection.tsx       # Full-bleed hero with responsive images
│   │   ├── FeedCard.tsx          # Social feed card component
│   │   └── PhoneMockup.tsx       # Phone frame wrapper
│   ├── nav/
│   │   └── Navbar.tsx            # Sticky nav, appears on scroll
│   ├── sections/
│   │   ├── Pipeline.tsx          # Content transformation animation
│   │   ├── DemoVideo.tsx         # Phone mockup with Cloudinary video
│   │   ├── HowItWorks.tsx       # 3-step process (Collect → Organize → Activate)
│   │   ├── WhyNow.tsx           # Problem/solution comparison
│   │   ├── EverybodyWins.tsx    # Stakeholder benefits (3 cards)
│   │   ├── ComparisonChart.tsx  # Traffic chart (Perk City vs traditional)
│   │   ├── CampaignLayers.tsx   # Campaign overlay concept
│   │   ├── CityDashboard.tsx    # Reporting/dashboard preview
│   │   ├── TrustedBy.tsx        # Social proof bar
│   │   └── PilotSignup.tsx      # Lead capture form
│   ├── footer/
│   │   └── Footer.tsx            # Site footer with nav links
│   └── ui/
│       ├── ScrollReveal.tsx      # Reusable scroll animation wrapper
│       └── AnimatedCard.tsx      # Hover-animated card
├── lib/
│   └── constants.ts              # Feed cards, pipeline items, campaign data
├── public/
│   ├── perk-logo-gold.svg        # Perk City logo
│   ├── Perk-City-Hero-Desktop-Header-Image.webp
│   └── Perk-City-Hero-Mobile-Header-Image.webp
├── .env.example                  # Environment variable template
└── docs/
    ├── ARCHITECTURE.md           # Architecture & design decisions
    └── SETUP.md                  # Detailed setup & deployment guide
```

## Page Section Order

The landing page renders sections in this order (see `app/page.tsx`):

1. **Navbar** - Fixed, appears after 150px scroll
2. **HeroSection** - Full-bleed hero, "95% Autopilot" messaging
3. **TrustedBy** - Social proof logos
4. **Pipeline** - Animated content transformation (vertical on mobile, horizontal on desktop)
5. **DemoVideo** - Cloudinary video in phone mockup
6. **HowItWorks** - Collect → Organize → Activate
7. **WhyNow** - "When the promo ends, the traffic stops" vs always-on
8. **EverybodyWins** - Benefits for Chambers, Businesses, Locals
9. **ComparisonChart** - Traffic over time comparison
10. **CampaignLayers** - Restaurant Week, Ale Trails, Scavenger Hunts
11. **CityDashboard** - Reporting dashboard preview
12. **PilotSignup** - Lead capture form with WACE member checkbox
13. **Footer** - Navigation links

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `POSTMARK_API_KEY` | No* | Postmark Server API Token for email notifications |
| `NOTIFICATION_EMAIL` | No* | Email address to receive signup notifications |
| `FROM_EMAIL` | No* | Sender email (must be verified in Postmark) |

*Form submissions are always sent to webhook.site regardless of Postmark config. Without Postmark, signups are logged to console.

## Lead Capture Flow

When someone submits the pilot signup form:

1. **Client** → `POST /api/pilot-signup` with form data
2. **API Route** validates required fields
3. **Webhook.site** receives full submission at `https://webhook.site/perk-city-signup` (for Airtable/Zapier integration)
4. **Postmark** sends formatted email notification (if configured)
5. **Client** shows success confirmation

### Form Fields

| Field | Required | Notes |
|-------|----------|-------|
| firstName | Yes | |
| lastName | Yes | |
| email | Yes | |
| organization | Yes | |
| organizationType | Yes | chamber, dmo, mainstreet, eda, municipality, other |
| city | Yes | |
| state | Yes | |
| message | No | Free text |
| isWaceMember | No | Checkbox, gets priority access badge |

## Analytics Events

Tracked via Vercel Analytics (`@vercel/analytics`):

| Event | Properties | Location |
|-------|-----------|----------|
| `cta_click` | `button: "join_pilot_hero"`, `location: "hero"` | Hero CTA |
| `cta_click` | `button: "see_demo"`, `location: "hero"` | Hero secondary CTA |
| `cta_click` | `button: "join_pilot_nav"`, `location: "navbar"` | Navbar CTA |
| `pilot_signup` | `organization_type`, `is_wace_member`, `city`, `state` | Form submission |

## Deployment

### Vercel (Recommended)

1. Import repo at [vercel.com/new](https://vercel.com/new)
2. Add environment variables from `.env.example`
3. Deploy — framework is auto-detected

### Other Platforms

```bash
npm run build    # Generates .next/ output
npm run start    # Starts production server on port 3030
```

## Key Design Decisions

- **Responsive Pipeline Animation**: Vertical flow on mobile (top-to-bottom), horizontal on desktop (left-to-right) to prevent crowding on small screens
- **Navbar hides on load**: Hero stays clean; navbar slides in after 150px scroll
- **Dual image hero**: Separate optimized images for desktop and mobile via `next/image`
- **Webhook + Email**: Webhook.site for persistent lead storage (can connect to Airtable), Postmark for instant email notifications
- **Green for growth**: Comparison chart uses green (#22c55e) for Perk City line, red for traditional campaigns

## Scripts

```bash
npm run dev      # Development server (port 3030, Turbopack)
npm run build    # Production build
npm run start    # Production server (port 3030)
npm run lint     # ESLint
```
