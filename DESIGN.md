# Design system — Perk City "Lights on"

## Direction

**Lights on**: a main street at dusk coming alive. Night navy, the Perk logo's own gold, and real product screens in device frames. The marketing site is Perk City's brand; the editions it powers (Boulder Now is the example) appear inside it as the product being shown, not as the site's own skin.

Primary positioning: **Perk City — Your city, live.** The platform serves chambers, destinations and communities anywhere. Boulder is a clearly attributed example.

Signature elements: the dusk main-street hero image with three people; the real night map that flies between real places; a five-phone tour of actual screens; the working community map; the rotating real post-to-event sequence.

The story, in order: your city live (hero) → the whole community on a map → what businesses already post becomes the guide → it stays on between campaigns → what people actually see → who it serves (members, locals, owners) → practical details → walkthrough.

## Typography

- Display: **Bricolage Grotesque** variable (weight 200–800, width 75–100, optical size). Headings 800 at width 92%, tracking -0.015em. Emphasis in headings is by colour, never italic (the face has none). Also used for buttons, the icon row and short heading-like lines.
- Text and UI: **Instrument Sans**, 18px/1.55 (17px on phones). Ledes 21px. Labels, forms and captions too.
- Labels: Instrument Sans 600–700, 11–13px, uppercase, 0.14–0.16em tracking. No monospace.
- Do not use Inter, Roboto, Archivo, Source Serif/Sans, Instrument Serif, Fraunces, Space Grotesk, Anybody or Brygada 1918 (the last two were tried and rejected).
- Emphasis inside headings is a colour change (`h2 em`), not a serif italic. Do not reintroduce an italic-serif accent word.
- Headings must fit at 360px without horizontal scrolling.

## Colour tokens

| Token           | Value   | Use                                                 |
| --------------- | ------- | --------------------------------------------------- |
| --night         | #0b1424 | Dark sections, text on light, device bezels         |
| --night-2       | #0e1930 | Second dark surface (always-on, footer, hero note)  |
| --gold          | #bba16b | The logo gold: rules, the members panel, underlines |
| --gold-hi       | #ecd08a | Lit windows, emphasis and actions on dark           |
| --brass         | #775d1f | Gold-family text and emphasis on light surfaces     |
| --paper         | #eef0f1 | Light page background (the map's own pale grey)     |
| --white         | #ffffff | Cards, forms, product surfaces                      |
| --muted         | #485264 | Secondary text on light                             |
| --on-dark       | #f4f1e8 | Text on dark                                        |
| --on-dark-muted | #b9c1ce | Secondary text on dark                              |
| --line          | #d3d8de | Hairlines on light                                  |
| --focus         | #b56720 | Keyboard focus outline (night on the gold panel)    |

`--accent`, `--btn-bg`, `--btn-fg` and `--btn-hover` are set per surface so headings and buttons invert correctly on dark sections. Gold is never body text on a light surface; use brass. Dark mode: not separately supported.

## Shape and space

- Buttons and the search field are capsules. Nothing else is: labels and states are carried by type, a hairline or a rule.
- Numbered gold circles (`.pin`) are the page's numbering device, taken from the product's own map cluster pins.
- Surfaces: 12–20px radii on cards, frames and forms. Shadows only where something sits above something else (phones, the map frame).
- Grid: 1320px max, 44px gutters desktop, 24px phone. Section rhythm alternates night and light; one gold block (members).
- Product screens are real captures in a plain dark device frame (`Phone.tsx`). Never draw a fake interface inside a frame.

## Motion

- Hero: still image, no load animation.
- The post-to-event sequence runs once when visible, with pause/replay, dimming stages not yet reached. Complete static view for reduced motion or no JavaScript.
- Hover lifts on cards and phones. No pulsing or scroll-triggered fade-ups, and no looping except the post-to-event rotation, which has a pause control. Native video controls; no autoplay.

## Components

- Hero image: a generated illustration, labelled "Illustrative image". It fades into the navy with a mask on the image itself.
- `Phone`: device frame around a dated capture, linked to the live page it shows.
- The live map in "Campaigns end. The guide stays on." flies a real night map of Vancouver, Washington between real places. The visitor activity is simulated and says so, on the map and beneath it. No counters, points or check-ins.
- Real search form navigates to the public search route. Real map capture with explicit activation for the live map; keep the external link and close control outside the frame; deny geolocation, camera and microphone.
- Owner tutorial uses the captioned video and explicitly fictional demonstration data.
- Native details/summary FAQs. A concrete email-based walkthrough CTA.

## Do not

- No emojis in text, controls or examples. Crop captures so none are visible.
- No rounded chip with a dot and uppercase label, decorative icon grids, glass panels, neon gradients, fake stats or unearned promises.
- No dark gradient scrims over photography; put captions beside or below images.
- No mock controls that imply a working feature. Label illustrations, simplified examples and dated content.
- No three identical feature cards or nested cards.
- Do not restyle captured product controls and call them shipped.

## Changelog

- 2026-12-11 (fonts, again): Taylor did not like Anybody + Brygada 1918 and chose Bricolage Grotesque + Instrument Sans from a four-way specimen (over Mona Sans, Funnel and Host Grotesk). The site is now all sans.
- 2026-12-11 (hero): Taylor asked for the earlier hero image of three people on a main street. It replaces the phone and the drawn street in the hero, fading into the navy on its left edge (a mask on the image, not a scrim over it). Messaging now leads with automatic upkeep: "Set it once. It runs itself."; campaigns are an optional level-up.
- 2026-12-11 (real map): Taylor rejected the drawn map: flying around a real city is what made the original feel legitimate. The live map now uses Mapbox (Standard style, night) over Vancouver, Washington (Taylor asked for a city other than Boulder) with real places; only the visitor activity is simulated.
- 2026-12-11 (live map): Taylor asked for the old Mission Control demo (live.perk.city) on the homepage, refreshed to match. Added a drawn night map with a camera tour, gold pulses and an activity feed, replacing the fifty-two-week strip. Approved as a labelled simulation; it loops while in view and has a pause control.
- 2026-12-11 (rotation): Taylor asked for the post-to-event sequence to rotate several real examples. It now cycles four real posts while playing, with a pause control and a named tab per business. This is the one approved looping animation; it stops under reduced motion.
- 2026-12-11 (simplify): Taylor asked for less text, more icons and Apple-like simplicity: premium, clear. Copy cut to one line per section, eyebrow labels removed, section headings centred, hero reduced to headline + one phone. Added a custom icon set (components/showcase/Icon.tsx: 24px, 1.5 stroke, rounded, shown inside map-pin circles). This is an approved exception to the "no icons as illustration" rule; icons must be our own drawings in pin circles, never a stock library, never in cards.
- 2026-12-11 (fonts): Taylor rejected Archivo + Source Serif 4 as cliche. Replaced with Anybody + Brygada 1918; heading tracking loosened to suit.
- 2026-12-11 (later): Taylor asked for a better look and feel, pointing at the earlier, more visual site and the story it told. Replaced the cream/serif system, which read as a copy of the Boulder Now product, with Perk City's own night-and-gold identity built from the logo; restored the visual storytelling (street scene, phones, always-on strip) using real captures and labelled illustration instead of the old synthetic stats.
- 2026-12-11: Local Editorial Showcase direction (Instrument Serif, Source Sans 3, paper/ink/wine). Superseded above; kept in Git history.
