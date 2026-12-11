# Design system — Perk City editorial presentation

## Direction

**Local Editorial Showcase**: a restrained, visual introduction to local discovery for Chamber leaders and business owners.
Signature elements: a working community map near the top and a real social post paired with its structured event, surrounded by readable excerpts of the actual product.

Primary positioning: **Perk City — Your city, live.** The platform serves chambers, destinations and communities anywhere. Boulder is a clearly attributed example, not the marketing site's primary identity. Use community-wide language in headings and calls to action; retain real business names and capture attribution as evidence.

This document adopts the approved Boulder Discover editorial system for the Perk City marketing site. The user explicitly authorized a complete overhaul of perk.city combining the visual editorial design with the older animated content-transformation story. Consumer and owner applications remain separate and are linked, not modified.

## Typography

- Display: Instrument Serif, regular and italic. Use scale and spacing for hierarchy; do not italicize every heading.
- Body: Source Sans 3, 400/500/600/700, 18px with 1.55 line height; mobile 17px.
- Meta: Source Sans 3, 12px, weight 600, modest tracking. No monospace or pulsing status labels.
- Existing type scale: 12 /14 /16 /18 /24 /32 /40 /48 /76 /122px. Responsive headline floor 72px; headings fit at 360px without horizontal scrolling.

## Colour tokens

| Token     | Value   | Use                                    |
| --------- | ------- | -------------------------------------- |
| --paper   | #f6f3eb | Background                             |
| --white   | #fffdf8 | Product-example surfaces               |
| --ink     | #183a32 | Primary text and dark sections         |
| --muted   | #58675e | Secondary text on light surfaces only  |
| --wine    | #941f38 | Chamber burgundy, actions and emphasis |
| --line    | #d6d9ca | Hairlines                              |
| --soft    | #e6e9de | Existing sage supporting surface       |
| --warm    | #e9dfca | Existing warm supporting surface       |
| --on-dark | #f6f3eb | Text on dark sections                  |
| --focus   | #b56720 | Existing keyboard focus outline        |

Dark mode: not supported. Maintain contrast on every surface.

## Shape and space

- Square surfaces and buttons. No default rounded pills or glass panels.
- Spacing scale: 4 /8 /12 /16 /24 /32 /40 /48 /64 /80 /112px for new component work. Existing page spacing is preserved unless a section is redesigned.
- Grid: 1320px max, desktop 44px gutters, mobile 24px. Asymmetric compositions with a dominant visual and a smaller explanatory column.
- Hairline borders. No blanket shadows, floating animation or tilted scrapbook frames.
- Product excerpts should be large enough to read at phone width. Whole-page screenshots can establish context; close-ups explain the value.

## Motion

One meaningful animated sequence: social post → organized facts → discovery. It runs once when visible, has pause/replay controls, and a complete static view for reduced motion or no JavaScript. No pulsing, bouncing or repeated scroll fade-ups. Native owner video controls; preload none, no autoplay. Discrete hover/focus transitions only.

## Components

- Functional SVG arrows, search and video controls; no Unicode pictographs or emojis. Icons are wayfinding, never feature illustrations.
- Product tour with keyboard-operable controls and all content available without JavaScript.
- Real search form navigates to the existing public search route; never a pretend search box.
- Actual component screenshots link to their real destinations and show a capture date. Avoid tiny, unreadable UI overviews.
- A large real map capture is immediately visible, with explicit activation for the live map. Loading the third-party application is optional. Keep an external map link and a close control outside the frame; deny geolocation, camera and microphone. No location prompts or scroll trapping while reading the page.
- Show editorial, search and calendar examples together in an asymmetric visual spread rather than concealing two of them behind tabs.
- Owner tutorial uses the existing captioned video and explicitly fictional demonstration data; no invented customer activity or fake metrics.
- Native details/summary FAQs. A concrete email-based walkthrough CTA.

## Do not

- No emojis in text, controls, examples or headings. Inspect raster/video examples for visible emojis too.
- No pills with a status dot, decorative icon grids, gradients, fake stats, or unearned commercial promises.
- No mock controls that imply a working feature. Label simplified examples and historical content.
- No three identical feature cards, nested cards, or colored left borders on cards.
- No new font or accent outside this established system.
- No repeated three-fragment slogans. Cut explanatory copy where a product excerpt communicates it.

## Existing-product capture boundary

Authentic captures may contain the shipped application's typography and card geometry. They are evidence, not new marketing component styles. Prefer clean snippets; do not restyle captured product controls and call them shipped. Do not import status pills, emoji or customer data into new examples. Any synthetic owner record stays visibly labeled.

## Changelog

- 2026-12-11: Documented the existing Discover palette/type system. User requested frontend-design plus /noslop, no emojis, a sophisticated presentation and visual examples of product components. Locked aligned layouts, functional SVG controls, readable close-ups, captioned owner walkthroughs and less copy for this revision.

- 2026-12-11: Taylor approved merging the two sites into a full perk.city overhaul and deployment. Preserve real examples and lead collection, replace synthetic statistics and obsolete claims, and keep the animated explanation restrained and accessible.
- 2026-12-11: Taylor requested a much more visual presentation including the interactive map, less Boulder-specific positioning, and the lead line “Your city, live.” Put the map before the explanatory sequence and show more product imagery at once.
