# Innspireo — Next.js Front End

A Next.js rebuild of [innspireo.com](https://innspireo.com) using the visual
language of the [Fidalgo](https://fidalgo.qodeinteractive.com/) theme demo:
content and information architecture from Innspireo, design system from Fidalgo.

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` config) |
| Fonts | `next/font/google` — Jost, Cormorant, Mrs Saint Delafield |
| Images | Generated vector artwork, rasterised to WebP with `sharp` |

No UI library, no animation library. The scroll reveals, counters, marquee and
accordion are ~40 lines each of plain React with `IntersectionObserver`.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Design system

Tokens were read off the Fidalgo demo's own stylesheets rather than eyeballed.
It ships several skins; this uses the default **viridian-green**.

| Token | Value | Use |
|---|---|---|
| `--color-ground` | `#102B2A` | page background |
| `--color-ground-deep` | `#042726` | alternating/darker sections |
| `--color-box` | `#1F3634` | raised panels |
| `--color-gold` | `#B58C67` | accent, links, script type |
| `--color-rule` | `#C9A581` | hairlines, borders, second heading line |
| `--color-body` | `#CED8D8` | body copy |

Typography follows Fidalgo's scale: headings are **Jost, weight 300,
uppercase**, with wide tracking (`0.1em`–`0.15em`) — `h1` 45px down to `h6`
12px, fluid via `clamp()`. Body is Jost 17px/1.647 weight 300. `Cormorant`
carries display statements and pull quotes; `Mrs Saint Delafield` is the
handwritten accent above section headings.

Reusable pieces live in [`app/globals.css`](app/globals.css): `.shell`
(container), `.kicker` (the `/ LABEL` eyebrow), `.script`, `.btn` /
`.btn--solid` (gold wipe on hover), `.link-arrow`, `.leader` (the dotted
leader borrowed from the theme's menu price rows), `.zoom` (slow image
hover zoom), `.reveal` and `.marquee-track`.

## Layout

```
app/
  layout.tsx          fonts, metadata, header/footer shell, skip link
  page.tsx            home
  about/ services/ jobs/ contact/ terms/
  not-found.tsx
  globals.css         design tokens + component classes
components/
  layout/             Header (sticky + fullscreen mobile menu), Footer,
                      FloatingActions (WhatsApp + back-to-top)
  sections/           Hero, FindUs, Stats, AboutIntro, Tiles, ServicesList,
                      Recruitment, ParallaxBand, Testimonials, GalleryStrip,
                      FaqSection, PageHero, ContactForm, JobBoard
  ui/                 Reveal, Counter, Marquee, Accordion, SectionHeading, Arrow
lib/
  site.ts             ALL copy and data
scripts/
  generate-images.mjs draws every image in public/images
public/images/        generated artwork (WebP)
```

## Imagery

No photography and no client assets ship with this project. Every image is
drawn from scratch by [`scripts/generate-images.mjs`](scripts/generate-images.mjs)
and rasterised to WebP with `sharp`:

```bash
node scripts/generate-images.mjs
```

18 images, ~400 kB in total. They are rendered as **atmospheric photographs**
rather than line drawings: warm light pools, backlit silhouettes,
depth-of-field bokeh, rim-lit glassware and film grain, graded into the deep
viridian and gold palette. The aim is a dim, premium restaurant interior.

How the look is built, in `generate-images.mjs`:

| Technique | What it does |
|---|---|
| `glow()` | radial light pools — pendants, candles, ambient warmth |
| `blur()` | gaussian depth-of-field; back wall, drapes and foreground sit at different blur radii |
| `bokeh()` | out-of-focus highlight discs, the signature of a dim interior shot |
| `bodyFill()` | dark-to-lit gradient across a form, so objects have volume |
| `finish()` | vignette plus film grain over every frame |

Objects are lit, not outlined. Each glass, plate and bottle gets a solid body,
a faint full edge and a **bright rim on the lit side only** — that asymmetry is
what stops them reading as wireframe.

The scenes: the hero and careers banner are a dining room and a chef's pass,
both with arcaded bar walls, backlit bottle shelves and pendant light cones;
plus a candlelit banquet table, a backlit arched window with a still life,
nine service scenes (each a lit subject on a counter — concierge bell, ledger
and lamp, toque, building site, rising chart, signage, storefronts, star
plaque, festoon-lit marquee) and five close-up still lifes.

Scenes are authored at full coordinates but rasterised from an SVG at 62%
and upscaled. Everything is soft, so the detail loss is invisible and the
blur filters render several times faster.

Page overlays are tuned to these images: the hero and inner-page scrims are
weighted left, where the type sits, so the room stays visible on the right
instead of being flattened by a full-frame wash.

The brand wordmark is likewise typographic, not an image — see
[`components/ui/Logo.tsx`](components/ui/Logo.tsx), which sets the name in the
site's own display face beside an arch glyph.

**These are illustrations, not photographs.** For launch, swap in real photos
of the properties, teams and events (or licensed stock). Each one is a single
path change in `lib/site.ts`; the real logo replaces `Logo.tsx` with an
`<Image>`.

### Editing content

Everything readable lives in [`lib/site.ts`](lib/site.ts) — nav, services,
FAQs, contact details, stats, testimonials. Components only render it, so copy
changes never touch JSX.

## Known gaps

These need a decision or real data before launch:

1. **Stat counters** (`stats` in `lib/site.ts`) — the live site animates these
   from zero, so the real figures are not in its markup. The numbers here
   (12 countries, 12 services, 2,500 placements, 15K databases) are
   **placeholders**; only "12 services" is derived from the actual list.
2. **Testimonials** — the live site publishes none. The three quotes are
   written placeholders, attributed only by role. Replace with real,
   attributable quotes.
3. **Contact form** — there is no backend, so a valid submission opens the
   visitor's mail client prefilled. Swap `handleSubmit` in
   `components/sections/ContactForm.tsx` for a POST to a route handler or a
   form service.
4. **Terms page** — placeholder wording; paste the approved terms in.
5. **Opening hours** — not published on the live site; assumed
   Mon–Fri 09:00–18:00, Sat to 14:00. Confirm.
6. **Conflicting contact details on the live site** — the footer link text
   reads `biju@innspireo.com` while its `mailto:` points at
   `info@innspireo.com`, and the jobs subdomain lists a different phone,
   email and address. This build uses `info@innspireo.com` and
   `+91 94474 97186`. Confirm which are current.
7. **Imagery is illustration, not photography** — see the section above.
   Real photos and the real logo should replace it before launch.
8. **The twelve vacancies on `/jobs` are samples** (`jobs` in `lib/site.ts`).
   Replace them with real openings, or wire the page to whatever system the
   team keeps them in. Category counts and the page's four figures are derived
   from the list, so they stay correct automatically. "Apply" opens a prefilled
   email — point it at an ATS when there is one.

## Troubleshooting

### `Cannot find module './883.js'` (or any `./<number>.js`)

A stale build cache, not a code fault. `next dev` and `next build` write
incompatible chunk layouts into `.next`; if both have run against it — or a
`next start` server is still alive while you run `next dev` — webpack-runtime
looks for a chunk id that no longer exists. A giveaway is `pages/_document.js`
appearing in the require stack, since this is an App Router project and has no
pages directory.

Fix it in three steps, in this order:

```bash
# 1. stop EVERY running next process (a dev server keeps a stale module
#    graph in memory, so deleting the cache alone will not fix it)
#    Windows PowerShell:
Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
  Where-Object { $_.CommandLine -match 'next' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force }

# 2. clear the cache
npm run clean

# 3. start fresh
npm run dev
```

To avoid it entirely: don't run `next build` or `next start` while a dev
server is up. If you must, send the build somewhere else —
`NEXT_DIST_DIR=.next-build npx next build` — which `next.config.ts` supports
for exactly this reason.

## Accessibility

Skip link, labelled nav landmarks, `aria-current` on the active nav item,
focus-visible outlines against the dark ground, real `aria-expanded` /
`aria-controls` on the accordion and menu, Escape-to-close and scroll-lock on
the mobile overlay, the rotating hero list exposed to screen readers as static
text, and a full `prefers-reduced-motion` block that disables reveals,
the marquee and the counters.
