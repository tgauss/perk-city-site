# Content and asset provenance

The December 11, 2026 redesign merges the original Perk City content-transformation explanation with the Boulder Discover editorial presentation. It uses real, approved public imagery and actual product captures instead of generic generated imagery or invented metrics.

## Assets in public/showcase

- boulder-baked.webp: existing Boulder Now editorial photography, December 10, 2026. Boulder Baked.
- mindful-works.jpg: existing member editorial photograph, November 23, 2026. Mindful Works group and handmade products.
- ozo-coffee.webp: existing public business-listing photograph of the OZO interior. It illustrates a business, not a claim of a customer-uploaded Qrati photo.
- boulder-chamber-logo.png / qrati-logo.svg: existing official marks from Boulder Now public assets.
- business.webp: December 11 capture of OZO Coffee East Pearl search result, business acf04a99-a7c6-47de-83f8-d5cabb1f79fd.
- guide.webp: December 11 capture of Coffee at Rosetta Hall, guide a94c9847-98b2-470e-a00f-deb04f27c134.
- event.webp: December 11 capture of Holiday Magic Fayre, Niwot Hall, event e6894147-0b12-44d1-bd6b-9c7ab352ddf0. Dated example; link opens current calendar.
- social-post.webp: original public Boulder Philharmonic Instagram image, https://www.instagram.com/p/DgteYKQBFZi/ . Saved post 6cd97497-cd5e-460d-9067-bb407f96c1a4 produced event 0387b564-8347-4a27-bd96-3f122ce843cb. Winter Wind’erland, December 11, 2026 at 2:30 PM MT, Stewart Auditorium/Longmont Museum. Verified from public feed December 11; no new extraction. The simplified diagram is historical and labeled, not a currently bookable listing.
- post-junkyard.webp: public Junkyard Social Club Facebook post image (saved post d158e5a1), which produced event 5f07c60f, Holiday Art Market at the Junkyard, December 13, 2026, noon, 2525 Frontier Ave.
- scene-locals.webp, scene-owner.webp, scene-chamber.webp: generated illustrations (Higgsfield, GPT Image 2, December 11, 2026) styled after the hero image, used in the locals, owners and chambers sections. Each is captioned "Illustrative image." They show no real people or businesses. The real OZO Coffee and Mindful Works photographs they replaced are still in public/showcase.
- post-highline.webp: a still frame from the public Highline Aesthetics Instagram reel, https://www.instagram.com/p/Dg0jFmxCUth/ (saved post e3b5a0f4, read from the public feed December 11, 2026). The quote and terms (Holiday Gift Card sale through 12/31, 10% to 20% off by amount, code Holiday26, Boulder location only) are verbatim from the caption. The deal card shows how an offer is drafted from a post; no published offer for it was verified, and the public feed had no live offers on that date. The card says "Goes live once the owner confirms."
- post-shreddys.webp: public Shreddy's Tacos Instagram post image, https://www.instagram.com/p/DgYdJg5v8Gy/ (saved post 94e584ae), which produced event b3021355, Cowgirl Karaoke, Wednesday December 16, 2026, 7 PM, 2690 Baseline Rd. The poster shows the venue's own drink price; it is their public post, not a Perk City offer.
- The three above were read from the public Boulder Now feed on December 11, 2026 (GET only, no new extraction), cropped square. Quotes in components/showcase/ContentFlow.tsx are verbatim from the captions, with emoji left out.
- owner-hours.{webm,mp4,jpg,vtt}: existing eight-second member-help tutorial with a fictional demonstration business. Explicitly labeled; never imply sample analytics/customer records are real.
- community-map.webp: December 11, 2026 capture of the actual Boulder map with the Drink category selected. The preview is dated; activating opens current data from https://www.bouldernow.com/boulder-co/map?category=drink.
- phone-{home,events,find,map,business,guide}.webp: December 11, 2026 captures of the live Boulder Now pages at a 390×780 phone viewport (2x), read-only, no location permission. home: edition front page; events: the calendar; find: search for "coffee"; map: Drink category; business: OZO Coffee East Pearl; guide: Coffee at Rosetta Hall. Each is cropped above any emoji in member posts and links to the page it shows.
- hero-main-street.webp / hero-main-street-mobile.webp: a newer version, supplied by Taylor on December 11, 2026, of the hero image from the February 2026 site (a shop owner, a shopper and a chamber representative on a main street at dusk), restored at Taylor's request on December 11, 2026. It is a generated illustration, not a photograph of real people or a real place, and is labelled "Illustrative image" in the hero.
- The live map in the always-on section (components/showcase/LiveMap.tsx) is a refresh of the earlier Mission Control demo at live.perk.city. The map is real (Mapbox Standard, night, Vancouver, Washington, the same city as the original demo, so the page is not all Boulder) and the ten places are real listings with coordinates from the public Perk City feed, read December 11, 2026. The visitor names and actions are simulated and labelled so on the map and beneath it. Actions are generic and name no invented events. It shows only things the product does (save an event, get directions, search, read a guide, open a profile, share a photo, plan a day) and no points, check-ins, receipts, offers or counters.
- share.jpg: rendered from this site's own hero at 1200×630.

## Updating

Refresh dated product captures when the shipped UI changes; capture actual public results, without location permissions, analytics or mutations. Preserve labels showing capture date. Keep original images sharp and readable; mobile product details belong in the full-width tour. Update the social share image after hero changes.

## Capability boundaries

- Social refresh is scheduled and depends on available sources; no 95%/100% or real-time guarantee.
- AI-generated offers require business confirmation before publication.
- Relevant member results receive priority, without making irrelevant results outrank accurate matches.
- Qrati uploads are reviewed before public gallery display and scoped to the business; do not promise private raw media URLs.
- No competing paid ads on a business page; editorial/homepage sponsorships remain possible.
- Members without social feeds still have business profiles; include B2B and nonprofits in examples.
- No verified redemptions, universal loyalty/wallet, GrowthZone integration, automatic editorial cadence or guaranteed ROI is promised.
- Keep contact paths usable and pricing as a discussion, not an invented offer.

## Platform positioning

Perk City is the product. “Your city, live.” is the lead line. The message to drive home (Taylor, December 11, 2026): it is automatic. What is happening across the city is featured without extra work from the chamber, the city or business owners, "set it and forget it". Deals pulled from social posts are a headline benefit for consumers ("feels like a coupon site in a good way"); say so, while keeping the owner-confirmation step visible. The guide is great daily on its own; campaigns (passports, crawls) are a secondary, optional level-up, never the premise of the site. Keep this honest: collection is scheduled and depends on what businesses share, launch involves setup, and owners can still correct their listings. Boulder Now appears as one attributed example edition; do not make its name the marketing site’s primary call to action or identity. The term “live” describes a living local guide, not instant or continuous social collection.
