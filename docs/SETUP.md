# Setup & Deployment Guide

## Prerequisites

- Node.js 18.17+ (recommended: 20.x or 22.x)
- npm 9+

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Required for email notifications (optional for development)
POSTMARK_API_KEY=your-postmark-server-token

# Where to send signup notifications
NOTIFICATION_EMAIL=taylor@perksocial.com

# Must be a verified Sender Signature in Postmark
FROM_EMAIL=systems@perk.studio
```

**Without Postmark configured:** Form submissions still work — they are sent to webhook.site and logged to the console.

### 3. Start the dev server

```bash
npm run dev
```

Opens at [http://localhost:3030](http://localhost:3030). Hot reloads on file changes via Turbopack.

### 4. Production build test

```bash
npm run build && npm run start
```

## Deployment to Vercel

### Option A: Import from GitHub (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the `tgauss/perk-city-site` repository
3. Vercel auto-detects Next.js — no build settings to change
4. Add environment variables:
   - `POSTMARK_API_KEY`
   - `NOTIFICATION_EMAIL`
   - `FROM_EMAIL`
5. Click Deploy

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel
# Follow prompts, then:
vercel env add POSTMARK_API_KEY
vercel env add NOTIFICATION_EMAIL
vercel env add FROM_EMAIL
vercel --prod
```

### After Deployment

- **Analytics**: Go to your Vercel project dashboard → Analytics tab. Enable Web Analytics. Custom events (`cta_click`, `pilot_signup`) will appear automatically.
- **Custom Domain**: Project Settings → Domains → Add `perkcity.com` or your domain
- **Update `metadataBase`**: If using a different domain than `perkcity.com`, update the `metadataBase` URL in `app/layout.tsx`

## Configuring Postmark

1. Sign up at [postmarkapp.com](https://postmarkapp.com)
2. Create a Server
3. Copy the **Server API Token** → this is your `POSTMARK_API_KEY`
4. Add a **Sender Signature** for your `FROM_EMAIL` address (Postmark requires email verification)
5. The email template is inline HTML in `app/api/pilot-signup/route.ts` — edit there if you want to change the notification format

## Configuring Webhook.site

The webhook URL (`https://webhook.site/perk-city-signup`) is currently hardcoded in `app/api/pilot-signup/route.ts`.

To change it:
1. Open `app/api/pilot-signup/route.ts`
2. Find `const WEBHOOK_URL = "https://webhook.site/perk-city-signup"`
3. Replace with your webhook URL

To connect to Airtable:
- Use webhook.site's "Actions" feature to forward to an Airtable automation webhook
- Or use Zapier/Make with a webhook trigger pointed at the same URL

## Updating Content

### Hero Copy
Edit `components/hero/HeroSection.tsx`:
- Headline text around line 92
- Subheadline text around line 103
- Badge text around line 83

### Section Content
Each section is a standalone component in `components/sections/`. Edit the component directly.

### Pipeline Animation Data
Edit `lib/constants.ts` to change:
- `rawPipelineItems` — the "raw social post" cards
- `cleanPipelineItems` — the "clean directory listing" cards
- `feedCards` — used in the feed card component

### Form Fields
To add/remove form fields:
1. Update the `FormData` type in `components/sections/PilotSignup.tsx`
2. Update `initialFormData` defaults
3. Add/remove the input JSX in the form
4. Update `PilotSignupData` type in `app/api/pilot-signup/route.ts`
5. Update the email template HTML/text in the same file

### Images
Replace files in `public/`:
- `perk-logo-gold.svg` — logo (referenced in Navbar and Footer)
- `Perk-City-Hero-Desktop-Header-Image.webp` — hero desktop
- `Perk-City-Hero-Mobile-Header-Image.webp` — hero mobile

### Demo Video
Edit the video URL in `components/sections/DemoVideo.tsx` (the `src` attribute on the `<video>` element).

## Troubleshooting

### Port already in use
The dev server runs on port 3030. If it's occupied:
```bash
# Find what's using port 3030
lsof -i :3030
# Or change the port in package.json scripts
```

### Framer Motion TypeScript errors
If you see type errors on `ease` arrays, use named easing:
```tsx
// Instead of: ease: [0.25, 0.4, 0.25, 1]
// Use:        ease: "easeOut" as const
```

### Build fails on images
Ensure images in `public/` exist and paths match exactly (case-sensitive on Linux/Vercel).

### Postmark emails not sending
- Verify `POSTMARK_API_KEY` is set in `.env.local`
- Verify `FROM_EMAIL` has a confirmed Sender Signature in Postmark
- Check Postmark dashboard → Activity for delivery logs
