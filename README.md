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
  about/ services/ contact/ terms/
  jobs/               vacancy list, and jobs/[id] per-vacancy pages
  candidate/          create-profile, sign-in
  employer/           register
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
  site.ts             ALL site copy and data
  jobs.ts             careers data: categories, vacancies, employers
scripts/
  generate-images.mjs draws every image in public/images
public/images/        generated artwork (WebP)
```

## Imagery

Real hospitality photography from [Unsplash](https://unsplash.com), whose
[licence](https://unsplash.com/license) grants free commercial use with no
permission or attribution required. 22 images, ~3.5 MB.

```bash
npm run photos            # rebuild from cached originals
npm run photos -- --force # re-download the originals
```

[`scripts/fetch-photos.mjs`](scripts/fetch-photos.mjs) holds the manifest —
one entry per slot with its photo id, output size, crop and a description.

The grade is deliberately light, so these read as real photographs:
brightness 1.03, saturation 1.06, gamma 1.02 and a gentle sharpen. **No
colour wash.** An earlier pass laid 42% of the brand green over everything;
it unified them but made every frame look dull and artificial, which is the
opposite of the point. Warm interiors already sit well beside the gold
accents, and the section scrims do the tying-together.

Selection favours warm, inviting rooms — filament pendants, timber, copper,
candlelight — over cold or blue-toned frames. `preCrop` trims an original
before the slot crop; it keeps another venue's signage out of shot.

Originals cache in `.photo-cache/` (gitignored); only the processed WebP is
committed, so a build never needs the network. Every slot is listed in
[CREDITS.md](CREDITS.md) with a link back to the source photo, so any image
can be traced or swapped.

Swapping in the client's own photography means replacing the file in
`public/images` — or pointing the manifest entry elsewhere. No component
changes.

**The brand wordmark is typographic, not an image** — see
[`components/ui/Logo.tsx`](components/ui/Logo.tsx).

## Motion

The reference theme leans on camera-like movement rather than UI animation,
so the same vocabulary is used here:

| Effect | Where | How |
|---|---|---|
| Ken Burns | hero and every page banner | 26s (38s on inner pages) scale-and-drift on the photo itself |
| Scroll parallax | hero, full-width CTA band | [`Parallax`](components/ui/Parallax.tsx) writes `--parallax`; `.parallax-layer` consumes it as a translate |
| Mask reveal | collage, tiles, gallery, recruitment, about portrait | image wipes up via `clip-path` while counter-scaling from 1.14 |
| Fade-up | all text blocks | `.reveal`, staggered with `delay` |
| Hover zoom | every image link | `.zoom`, 1.2s ease |
| Marquee | hero footer strip, footer | seamless `-50%` translate |
| Drift | testimonial quote marks | slow 9s float |

`Parallax` only reads layout inside a `requestAnimationFrame`, and only while
the element is on screen — an `IntersectionObserver` gates it, so scrolled-past
sections cost nothing.

Everything above is disabled under `prefers-reduced-motion: reduce`, including
the Ken Burns push, parallax translate, clip-path wipe and drift.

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
7. **Photography is licensed stock, not the client's own.** It is correctly
   licensed for commercial use, but swapping in real photos of their
   properties, teams and events would be stronger. See [CREDITS.md](CREDITS.md).
8. **The team card image is a kitchen scene, not a portrait of Biju Mohamed.**
   Using a stock face for a named person would misrepresent them. Replace with
   a real portrait.
9. **No backend behind any form.** The contact, candidate-profile and
   employer-registration forms validate and then open a prefilled email.
   Candidate sign-in has nothing to authenticate against, so it says so
   rather than faking a session — see
   [`CandidateSignInForm`](components/sections/CandidateSignInForm.tsx).
   Each has one `onSubmit` to swap for a POST when an API exists.
10. **Employers are described, not named.** Each vacancy carries an employer
   profile — type, size, location, established, about, what they offer — but
   no company name and, deliberately, **no contact details**: the `Employer`
   type has no field for them, so none can leak. Applications route through
   Innspireo, which is both the agency model and the right privacy posture.
   Swap in real client names when they are confirmed.
11. **The twelve vacancies on `/jobs` are samples** (`jobs` in `lib/site.ts`).
   Replace them with real openings, or wire the page to whatever system the
   team keeps them in. Category counts and the page's four figures are derived
   from the list, so they stay correct automatically. "Apply" opens a prefilled
   email — point it at an ATS when there is one.

## Troubleshooting

### `JavaScript heap out of memory` during build

The build worker exhausted the default Node heap on this machine. `npm run
build` therefore runs Next through `node --max-old-space-size=4096`, which
works the same on Windows and POSIX — unlike an inline `NODE_OPTIONS=`
prefix, which Windows `cmd` does not understand.

If a build is killed part-way, its cache can leave a stale prerendered page
behind and the next build may reuse it. `npm run clean` before rebuilding
clears that.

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
