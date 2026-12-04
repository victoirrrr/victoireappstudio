# DESIGN.md: Victoir App Studio (victoirappstudio.com)

Status: v2, owner direction of 22 and 23 Nov 2026. Replaces v1 (hero arc, Newsreader, shelf, Kit family).

Scope: the studio's iOS apps only. No CV, consulting or career content.

## Structure reference

- **Structural reference:** truetapp.com (an indie iOS studio site). We take its section order and layout ideas only, never its copy, pictures, colours or code.
- **The taste-skill gate:** on 23 Nov 2026 the owner tried the gate's stricter layout, then chose this bouncy version ("Go back to bouncy").
  The gate's rules on tilt, scroll entrances, loops, marquees, alternating splits and screen heights do not apply to this site.
- Home, top to bottom (v3, 24 Nov 2026: owner chose to cut repetition and give each app its own page):
  1. **Nav:** the logo left; Apps, Studio, Contact right. Transparent at the top, frosted canvas and a 1px line after 40px.
  2. **Hero, split:** eyebrow, "Apps built with real purpose." with the crimson second half, a short first-person line, a dark pill and a ghost pill, and three facts.
     On the right, the two live apps' App Store screenshots, tilted and overlapping, with their icons and one blank "coming soon" tile.
  3. **Apps:** one showcase per live app: the owner's photo of the app in use, wide, with a white card inset over its lower corner
     (icon, number and category, headline, rating with one real review, the App Store badge, "Everything about <app>"). Sides alternate.
  4. **Studio:** the light logo on a dark tile, a first-person note with the count of apps on the way, three facts, and the email (`#contact`).
  5. **Footer (dark, slim):** the light logo and a line, one row of links (each app page, Studio, the email), © and the Apple service-mark line.
- **App pages (`/<slug>`, live apps only):** intro with icon, facts, name, subtitle, one-liner, rating, the App Store badge and the price note;
  the photo; five real screens in phone frames; what it does (title, body, three rows); every review; Help with Privacy, Terms and Email support.
  Privacy and terms live at `/<slug>/privacy` and `/<slug>/terms`.
- **Removed in v3:** the ticker, the dark apps list, the record discs, the contact panel and the looping motion (icon bob, disc spin, rings, twinkle).

## App roster rules

- Live apps, in this order: **Kwesti (01), Morb (02).** Kit (03) is built and waiting for release (see "Kit on release day").
- **Unlaunched apps are anonymous.** Kit, Kit Pouch and GLP-1 show only as blank tiles (the logo's star on a dark squircle) labelled "Coming soon".
  No name, icon, screenshot or description of them appears anywhere on the public site, its sitemap or its footer.
  Their privacy and support pages stay at their URLs for App Store review, unlinked.
- The coming-soon count comes from the data: every app that is not live is one blank slot.

## Colour

| Token | Hex | Role |
|---|---|---|
| canvas | #F6F5F6 | Page background |
| canvas-2 | #EEECEE | Studio band |
| surface | #FFFFFF | Ghost pill, cards |
| ink | #1D1519 | Text, dark pill (sampled from the logo's wordmark) |
| ink-2 | #4A4246 | Secondary text (7:1 or more on both light grounds) |
| line / line-strong | #E4E0E3 / #C9C1C6 | Rules |
| night / night-2 / night-line | #110D10 / #1B1519 / #2C2429 | Dark sections |
| night-ink / night-ink-2 | #F6F2F4 / #A99FA5 | Text on dark |
| crimson | #E2453F | Logo ribbon, light end: ticker, contact panel, cursor ring, dots |
| crimson-deep | #A61E2E | Logo ribbon, dark end: the contact gradient |
| crimson-text | #C42620 | Crimson as text on light |
| crimson-night | #FF6B5E | Crimson as text on dark |

Banned: purple or indigo, purple-to-blue gradients, gradient text, neon glow, cream with sage.

## Type

- **One family: Apple's SF Pro, through the system stack.**
  `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "Segoe UI", Roboto, Arial, sans-serif`.
  Apple's licence does not allow hosting SF on the web, so Apple devices show SF and others their system sans.
- Mono for eyebrows, numbers and notes: `ui-monospace, "SF Mono", Menlo`.
- Headings 700, tracking -0.035em, `text-wrap: balance`.

| Style | Size (390 to 1440) | Line height |
|---|---|---|
| Hero | 44 to 88 | 0.98 |
| H2 | 36 to 68 | 1.02 |
| H3 | 28 to 40 | 1.05 |
| Lead | 17 to 20 | 1.55 |
| Body | 17 | 1.55 |
| Small | 14 | |
| Eyebrow | 12 mono, uppercase, +0.14em | |

## Spacing, radius, shadow

- 4px base: 4, 8, 12, 16, 24, 32, 48, 72, 120. Section padding 120 desktop, 72 mobile. Content max 1200, gutter 24 (16 mobile).
- Radius: icons 22.5% (iOS squircle), small 14, cards and screenshots 28, panels 40, pills 999.
- Shadows: phone `0 50px 90px -40px rgba(29,10,18,.55)`, icon `0 18px 30px -14px rgba(29,10,18,.45)`, soft `0 24px 60px -30px rgba(29,10,18,.30)`.

## Motion (bouncy by owner request)

- **Springs:** `--spring` is a damped spring (stiffness 170, damping 12) as CSS `linear()`, and `--spring-soft` a gentler one. Hovers use 700ms springs; entrances 900ms.
- **Entrances:** every `[data-pop]` rises 28px from 94% scale with a spring overshoot as it reaches the screen, staggered 70ms by `--d`.
- **Hovers:** buttons lift and grow (press: squish to 94%), icons wiggle, rows nudge, screenshots straighten, logos tilt.
- **Loops:** none since v3. Motion is entrances and hovers only.
- **Cursor ripple (fine pointers only):** a 28px crimson ring that trails the pointer and grows over links, faint rings left every 140ms of movement, and a bigger ripple on click.
- **Reduced motion:** no entrances, loops or cursor. Everything shows at rest.
- Animate `transform`, `rotate`, `scale` and `opacity` only. No scroll-jacking or parallax.

## Imagery

- **Owner files only:**
  - App Store marketing screenshots in `src/assets/apps/<slug>/promo/`
  - icons in `src/assets/apps/<slug>/icon.png`
  - the logo in `src/assets/brand/` (`logo.png`, `logo-light.png` for dark grounds, `mark.png` for favicons)
- The originals live in `/Assets` (gitignored). Every PNG ships as AVIF/WebP.
- **App Store badge:** the official black SVG in `public/badges/`, unmodified, one per featured section.
  Elsewhere the text link reads "View <app> on the App Store".

## Facts the owner has confirmed

Building since 2025 · 500+ downloads · 4.8 average App Store rating. Use nothing else as a figure.

## Adding an app

1. Add `src/data/apps/<slug>.json`.
2. Add its icon and `promo/` screenshots.
3. While it is not live, it is a blank "Coming soon" slot.

When it goes live, set `status: "live"` and `appStoreUrl`, and add `tagline`, `promo {hero, list, feature}` and `feature {title, body, rowsTitle, rows[3]}`.
Add `scene {file, alt, focus}` (a photo of the app in use) for its home showcase. It then gets a showcase, its own page, a footer link and JSON-LD with no code change.
The hero shows the first two live apps.

## Apps without a photo yet

An app with `stage` (three file names from `screens/`) and no `scene` gets a showcase panel in its own `palette.bg`
with those three real screens in tilted phone frames. Its page intro shows the first screen in a phone frame when there is no `promo`.
A real photo (`scene`) replaces the panel as soon as one exists.

## Kit on release day

Kit's page is live at `/kit` behind a password (owner request, 4 Dec 2026): `"privatePage": true` in kit.json builds it,
and `worker/index.js` asks for the password (the `KIT_PASSWORD` Cloudflare secret; any user name). It has no App Store badge,
is noindex, and nothing links to it. `/kit/privacy` and `/kit/support` stay open for App Review.
The home showcase, footer link, sitemap entry and JSON-LD stay off while kit.json has `"status": "soon"`.
Preview them locally with `PREVIEW_APPS=kit npm run dev` (never set it in Cloudflare).
After pressing Release in App Store Connect:
1. In `kit.json` set `"status": "live"` and `"statusLabel": "Live"`, and delete `"privatePage": true`.
2. In `wrangler.jsonc` delete the `"main"` line, `"binding"` and `"run_worker_first"`, so /kit opens without a password.
3. Open https://apps.apple.com/app/id6804800015 and check it shows Kit; if Apple gives a different link, paste it into `appStoreUrl`.
4. Commit and push to `main`.

## Anti-references

Generic SaaS landing pages, centred hero plus three feature cards, default shadcn/Tailwind, glassmorphism dashboards, buzzword copy, em dashes, exclamation marks.
