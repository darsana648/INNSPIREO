/**
 * Generates the site's imagery as original vector artwork, then rasterises
 * it to WebP with sharp.
 *
 *   node scripts/generate-images.mjs
 *
 * Everything is drawn from scratch here — no third-party or client assets.
 * The visual language follows the site's design tokens: deep viridian ground,
 * thin gold line work, arch motifs, generous negative space, fine grain.
 *
 * Edit a scene below and re-run to regenerate. Output: public/images/*.webp
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "images");

/* ----------------------------------------------------------------- palette */

const C = {
  ground: "#102b2a",
  deep: "#07201f",
  lift: "#17403d",
  gold: "#b58c67",
  rule: "#c9a581",
  pale: "#ced8d8",
};

/* ------------------------------------------------------------- primitives */

/**
 * Global stroke multiplier. Emblems are authored at a convenient size and then
 * scaled up by a transform, which would thicken their strokes; drawing them
 * with SW = 1/k keeps the final line weight constant across every image.
 */
let SW = 1;

const stroke = (w = 2, o = 0.75, color = C.rule) =>
  `fill="none" stroke="${color}" stroke-opacity="${o}" stroke-width="${(w * SW).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"`;

/** Draw `fn` with strokes pre-divided by `k`, for art about to be scaled by k. */
const atScale = (k, fn) => {
  const prev = SW;
  SW = prev / k;
  const out = fn();
  SW = prev;
  return out;
};

const line = (x1, y1, x2, y2, a = stroke()) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`;

const circle = (cx, cy, r, a = stroke()) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" ${a}/>`;

const rect = (x, y, w, h, a = stroke()) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${a}/>`;

const path = (d, a = stroke()) => `<path d="${d}" ${a}/>`;

/** Arch: flat sides rising to a semicircular head. `y` is the very top. */
const arch = (x, y, w, h, a = stroke()) => {
  const r = w / 2;
  return path(
    `M ${x} ${y + h} L ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w} ${y + h}`,
    a,
  );
};

/** Five-pointed star, drawn as a closed path. */
const star = (cx, cy, r, a = stroke()) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.4;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(ang) * rad).toFixed(2)} ${(cy + Math.sin(ang) * rad).toFixed(2)}`);
  }
  return path(`M ${pts.join(" L ")} Z`, a);
};

/** Fan of fronds — a palm, suggested rather than drawn. */
const palm = (x, y, h, spread, a = stroke(2, 0.5)) => {
  let s = line(x, y, x, y - h, a);
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const dir = t < 0.5 ? -1 : 1;
    const ang = (t - 0.5) * 2;
    const tipX = x + dir * spread * Math.abs(ang) * 1.1 + ang * spread * 0.3;
    const tipY = y - h - spread * 0.35 + Math.abs(ang) * spread * 0.55;
    s += path(
      `M ${x} ${y - h} Q ${x + (tipX - x) * 0.45} ${y - h - spread * 0.5} ${tipX} ${tipY}`,
      a,
    );
  }
  return s;
};

/** Repeated vertical bars — balustrade, railing, column run. */
const bars = (x, y, w, h, n, a = stroke(1.6, 0.5)) => {
  let s = "";
  for (let i = 0; i <= n; i++) s += line(x + (w / n) * i, y, x + (w / n) * i, y + h, a);
  return s;
};

/** Scale a drawing about a point, so emblems can be authored at a handy size. */
const scaleAround = (cx, cy, k, content) =>
  `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${content}</g>`;

/** Concentric rings, fading outward. */
const rings = (cx, cy, r0, step, n, base = 0.3) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    s += circle(cx, cy, r0 + step * i, stroke(1.5, base * (1 - i / n)));
  }
  return s;
};

/** Dotted arc of small marks, used as a decorative horizon. */
const speckle = (seed, w, h, n, max = 2.4) => {
  let rnd = seed;
  const next = () => {
    rnd = (rnd * 1103515245 + 12345) & 0x7fffffff;
    return rnd / 0x7fffffff;
  };
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = next() * w;
    const y = next() * h;
    const r = 0.5 + next() * max * 0.4;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${C.rule}" fill-opacity="${(0.08 + next() * 0.22).toFixed(2)}"/>`;
  }
  return s;
};

/* ----------------------------------------------------------------- wrapper */

/**
 * Shared document: vignette, grain, a hairline inset border.
 * `seed` varies the grain so no two images share a texture.
 */
const doc = (w, h, body, seed = 3) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="vig" cx="50%" cy="38%" r="78%">
      <stop offset="0%" stop-color="${C.lift}"/>
      <stop offset="55%" stop-color="${C.ground}"/>
      <stop offset="100%" stop-color="${C.deep}"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${C.deep}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${C.deep}" stop-opacity="0.85"/>
    </linearGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>

  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  ${body}
  <rect width="${w}" height="${h}" fill="url(#fade)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.055"/>
  <rect x="${Math.round(w * 0.022)}" y="${Math.round(w * 0.022)}" width="${w - Math.round(w * 0.044)}" height="${h - Math.round(w * 0.044)}" fill="none" stroke="${C.rule}" stroke-opacity="0.18" stroke-width="1.5"/>
</svg>`;

/* ------------------------------------------------------------------ scenes */

/** Grand colonnade with a low sun — the home banner. */
const heroScene = (w, h) => {
  const base = h * 0.8;
  // low sun, high and right of centre
  let s = rings(w * 0.76, h * 0.24, 160, 50, 5, 0.3);
  s += circle(w * 0.76, h * 0.24, 132, `fill="${C.gold}" fill-opacity="0.08"`);

  // colonnade — the dominant form
  const n = 6;
  const span = w * 0.58;
  const aw = span / n;
  const x0 = (w - span) / 2;
  // keep the bays at a classical ~1:2.3 width-to-height ratio
  const ah = aw * 0.78 * 2.3;
  for (let i = 0; i < n; i++) {
    s += arch(x0 + aw * i + aw * 0.11, base - ah, aw * 0.78, ah, stroke(2.6, 0.66));
    // slender column shadow between bays
    if (i > 0) s += line(x0 + aw * i, base - ah * 0.82, x0 + aw * i, base, stroke(1.2, 0.18));
  }
  // entablature
  s += line(x0 - 26, base - ah - 10, x0 + span + 26, base - ah - 10, stroke(2.8, 0.74));
  s += line(x0 - 40, base - ah - 30, x0 + span + 40, base - ah - 30, stroke(1.8, 0.44));
  // upper balustrade
  s += bars(x0 + 14, base - ah - 86, span - 28, 54, 30, stroke(1.4, 0.3));
  s += line(x0 - 20, base - ah - 92, x0 + span + 20, base - ah - 92, stroke(2, 0.48));
  // plinth
  s += line(x0 - 26, base, x0 + span + 26, base, stroke(2.8, 0.74));
  s += line(x0 - 44, base + 18, x0 + span + 44, base + 18, stroke(1.6, 0.34));

  // palms, kept clear of both the edges and the colonnade
  s += palm(w * 0.115, base, 330, 118, stroke(2.2, 0.42));
  s += palm(w * 0.885, base, 280, 102, stroke(2.2, 0.34));

  // horizon and still water
  s += line(0, base, w, base, stroke(1.8, 0.3));
  for (let i = 1; i <= 5; i++) {
    const y = base + 40 + i * 26;
    s += line(w * 0.08 * i, y, w * 0.08 * i + w * 0.34, y, stroke(1.4, 0.14));
  }
  s += speckle(11, w, h * 0.7, 150);
  return s;
};

/** Long banquet table under pendant lights. */
const banquetScene = (w, h) => {
  const floor = h * 0.62;
  const ty = h * 0.68; // table back edge
  const tb = h * 0.9; // table front edge
  let s = "";

  // arcaded back wall, standing on the floor line
  for (let i = 0; i < 5; i++) {
    const ax = w * 0.08 + i * w * 0.172;
    s += arch(ax, h * 0.14, w * 0.128, floor - h * 0.14, stroke(2.2, 0.34));
    s += arch(ax + w * 0.018, h * 0.165, w * 0.092, floor - h * 0.165, stroke(1.2, 0.16));
  }
  s += line(0, floor, w, floor, stroke(2, 0.42));

  // pendant lamps, hung from inside the frame
  for (let i = 0; i < 3; i++) {
    const px = w * 0.26 + i * w * 0.24;
    s += line(px, h * 0.06, px, h * 0.26, stroke(1.6, 0.4));
    s += path(
      `M ${px - 62} ${h * 0.37} Q ${px} ${h * 0.23} ${px + 62} ${h * 0.37} Z`,
      stroke(2.4, 0.62),
    );
    s += circle(px, h * 0.4, 7, `fill="${C.gold}" fill-opacity="0.55"`);
    s += circle(px, h * 0.38, 92, `fill="${C.gold}" fill-opacity="0.05"`);
  }

  // long table in light perspective
  s += path(
    `M ${w * 0.05} ${ty} L ${w * 0.95} ${ty} L ${w * 0.86} ${tb} L ${w * 0.14} ${tb} Z`,
    stroke(2.6, 0.64),
  );
  s += line(w * 0.07, ty + (tb - ty) * 0.26, w * 0.93, ty + (tb - ty) * 0.26, stroke(1.4, 0.22));

  // place settings — plate, cover, two covers of cutlery
  for (let i = 0; i < 5; i++) {
    const px = w * 0.18 + i * w * 0.16;
    const py = ty + (tb - ty) * 0.56;
    s += circle(px, py, 44, stroke(2.2, 0.56));
    s += circle(px, py, 27, stroke(1.4, 0.32));
    s += circle(px, py, 11, stroke(1.1, 0.2));
    s += line(px - 66, py - 26, px - 66, py + 26, stroke(1.8, 0.4));
    s += line(px + 66, py - 26, px + 66, py + 26, stroke(1.8, 0.4));
  }

  // two candles for height on the table line
  for (const cx of [w * 0.34, w * 0.66]) {
    s += line(cx, ty - 6, cx, ty - 74, stroke(2.2, 0.5));
    s += path(`M ${cx} ${ty - 78} Q ${cx + 9} ${ty - 94} ${cx} ${ty - 110} Q ${cx - 9} ${ty - 94} ${cx} ${ty - 78} Z`, stroke(2, 0.66, C.gold));
    s += circle(cx, ty - 94, 34, `fill="${C.gold}" fill-opacity="0.07"`);
  }

  s += speckle(29, w, h, 120);
  return s;
};

/** Tall arched window with a small interior still life. */
const windowScene = (w, h) => {
  const aw = w * 0.6;
  const x = (w - aw) / 2;
  const sill = h * 0.8;
  let s = arch(x, h * 0.09, aw, sill - h * 0.09, stroke(2.6, 0.62));
  // mullions
  s += line(w / 2, h * 0.09, w / 2, sill, stroke(1.6, 0.32));
  for (let i = 1; i <= 3; i++) {
    s += line(x, h * 0.33 + i * h * 0.14, x + aw, h * 0.33 + i * h * 0.14, stroke(1.6, 0.26));
  }
  s += arch(x + aw * 0.1, h * 0.115, aw * 0.8, sill - h * 0.115, stroke(1.2, 0.18));

  // sill and a hint of floor
  s += line(x - 46, sill, x + aw + 46, sill, stroke(2.6, 0.7));
  s += line(x - 20, sill + 22, x + aw + 20, sill + 22, stroke(1.4, 0.22));

  // still life on the sill: a stoppered carafe between two glasses
  const by = sill;
  s += path(
    `M ${w * 0.455} ${by - 206} L ${w * 0.455} ${by - 148} Q ${w * 0.4} ${by - 118} ${w * 0.4} ${by - 58} Q ${w * 0.4} ${by} ${w * 0.5} ${by} Q ${w * 0.6} ${by} ${w * 0.6} ${by - 58} Q ${w * 0.6} ${by - 118} ${w * 0.545} ${by - 148} L ${w * 0.545} ${by - 206} Z`,
    stroke(2.4, 0.64),
  );
  s += line(w * 0.455, by - 206, w * 0.545, by - 206, stroke(2, 0.5));
  s += circle(w * 0.5, by - 220, 13, stroke(2, 0.5));
  s += path(`M ${w * 0.405} ${by - 78} Q ${w * 0.5} ${by - 64} ${w * 0.595} ${by - 78}`, stroke(1.6, 0.3));

  for (const gx of [w * 0.285, w * 0.715]) {
    s += path(
      `M ${gx - 34} ${by - 150} Q ${gx - 34} ${by - 74} ${gx} ${by - 74} Q ${gx + 34} ${by - 74} ${gx + 34} ${by - 150} Z`,
      stroke(2.2, 0.56),
    );
    s += line(gx - 34, by - 112, gx + 34, by - 112, stroke(1.4, 0.26));
    s += line(gx, by - 74, gx, by, stroke(2, 0.5));
    s += line(gx - 25, by, gx + 25, by, stroke(2.2, 0.56));
  }

  s += rings(w / 2, h * 0.34, aw * 0.6, 44, 3, 0.16);
  s += speckle(47, w, h, 90);
  return s;
};

/* ------------------------------------------------- service / motif scenes */

/** Shared service layout: a big soft arch, a centred emblem, a baseline. */
const PLATE_K = 2.3;

const plate = (w, h, emblemFn, seed) => {
  let s = arch(w * 0.09, h * 0.07, w * 0.82, h * 0.74, stroke(2.2, 0.28));
  s += circle(w / 2, h * 0.44, w * 0.36, `fill="${C.gold}" fill-opacity="0.05"`);
  s += rings(w / 2, h * 0.44, w * 0.38, w * 0.05, 3, 0.18);
  // emblems are authored around a ~±130 unit box, then scaled to fill the plate
  s += scaleAround(
    w / 2,
    h * 0.44,
    PLATE_K,
    atScale(PLATE_K, () => emblemFn()),
  );
  s += line(w * 0.18, h * 0.87, w * 0.82, h * 0.87, stroke(1.8, 0.4));
  s += line(w * 0.31, h * 0.905, w * 0.69, h * 0.905, stroke(1.4, 0.22));
  s += speckle(seed, w, h, 80);
  return s;
};

/** Concierge bell and key — recruitment. */
const emblemBell = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.44;
  let s = path(
    `M ${cx - 92} ${cy + 46} Q ${cx - 92} ${cy - 62} ${cx} ${cy - 62} Q ${cx + 92} ${cy - 62} ${cx + 92} ${cy + 46} Z`,
    stroke(2.6, 0.78),
  );
  s += line(cx - 112, cy + 46, cx + 112, cy + 46, stroke(2.6, 0.78));
  s += circle(cx, cy - 74, 11, stroke(2.2, 0.7));
  s += line(cx - 60, cy + 20, cx + 60, cy + 20, stroke(1.4, 0.26));
  // key below
  s += circle(cx - 6, cy + 104, 17, stroke(2.2, 0.6));
  s += line(cx + 11, cy + 104, cx + 86, cy + 104, stroke(2.2, 0.6));
  s += line(cx + 70, cy + 104, cx + 70, cy + 120, stroke(2.2, 0.6));
  s += line(cx + 86, cy + 104, cx + 86, cy + 122, stroke(2.2, 0.6));
  return s;
};

/** Document, seal and checks — HR and compliance. */
const emblemDoc = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.42;
  let s = path(
    `M ${cx - 76} ${cy - 104} L ${cx + 44} ${cy - 104} L ${cx + 76} ${cy - 70} L ${cx + 76} ${cy + 104} L ${cx - 76} ${cy + 104} Z`,
    stroke(2.6, 0.76),
  );
  s += path(`M ${cx + 44} ${cy - 104} L ${cx + 44} ${cy - 70} L ${cx + 76} ${cy - 70}`, stroke(2, 0.5));
  for (let i = 0; i < 5; i++) {
    const wq = i % 2 === 0 ? 96 : 66;
    s += line(cx - 50, cy - 48 + i * 26, cx - 50 + wq, cy - 48 + i * 26, stroke(1.6, 0.3));
  }
  // seal
  s += circle(cx + 54, cy + 86, 30, stroke(2.2, 0.66));
  s += star(cx + 54, cy + 86, 15, stroke(1.6, 0.5));
  return s;
};

/** Toque and open book — training. */
const emblemToque = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.4;
  let s = path(
    `M ${cx - 74} ${cy + 34} L ${cx - 74} ${cy - 14} Q ${cx - 110} ${cy - 30} ${cx - 82} ${cy - 62} Q ${cx - 74} ${cy - 102} ${cx - 26} ${cy - 90} Q ${cx} ${cy - 118} ${cx + 26} ${cy - 90} Q ${cx + 74} ${cy - 102} ${cx + 82} ${cy - 62} Q ${cx + 110} ${cy - 30} ${cx + 74} ${cy - 14} L ${cx + 74} ${cy + 34} Z`,
    stroke(2.6, 0.76),
  );
  s += line(cx - 74, cy - 14, cx + 74, cy - 14, stroke(1.8, 0.4));
  // open book
  s += path(
    `M ${cx - 96} ${cy + 72} Q ${cx - 48} ${cy + 58} ${cx} ${cy + 76} Q ${cx + 48} ${cy + 58} ${cx + 96} ${cy + 72} L ${cx + 96} ${cy + 128} Q ${cx + 48} ${cy + 112} ${cx} ${cy + 130} Q ${cx - 48} ${cy + 112} ${cx - 96} ${cy + 128} Z`,
    stroke(2.4, 0.7),
  );
  s += line(cx, cy + 76, cx, cy + 130, stroke(1.6, 0.4));
  return s;
};

/** Building under construction with a crane — new projects. */
const emblemBuild = (w, h) => {
  const cx = w / 2;
  const base = h * 0.62;
  let s = rect(cx - 86, base - 150, 112, 150, stroke(2.4, 0.74));
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      s += rect(cx - 72 + c * 34, base - 136 + r * 34, 20, 20, stroke(1.4, 0.3));
    }
  }
  // crane
  s += line(cx + 62, base, cx + 62, base - 226, stroke(2.4, 0.66));
  s += line(cx + 4, base - 226, cx + 122, base - 226, stroke(2.4, 0.66));
  s += line(cx + 62, base - 226, cx + 30, base - 196, stroke(1.6, 0.4));
  s += line(cx + 62, base - 226, cx + 100, base - 196, stroke(1.6, 0.4));
  s += line(cx + 26, base - 226, cx + 26, base - 170, stroke(1.6, 0.46));
  s += rect(cx + 12, base - 170, 28, 22, stroke(1.8, 0.5));
  s += line(cx - 104, base, cx + 136, base, stroke(2.4, 0.7));
  return s;
};

/** Ascending bars with an arrow — turnaround and profit. */
const emblemChart = (w, h) => {
  const cx = w / 2;
  const base = h * 0.56;
  let s = line(cx - 104, base, cx + 104, base, stroke(2.4, 0.7));
  s += line(cx - 104, base, cx - 104, base - 170, stroke(2.4, 0.7));
  const hs = [46, 80, 118, 156];
  hs.forEach((bh, i) => {
    s += rect(cx - 82 + i * 46, base - bh, 30, bh, stroke(2, 0.58));
  });
  s += path(
    `M ${cx - 86} ${base - 62} L ${cx - 24} ${base - 96} L ${cx + 22} ${base - 128} L ${cx + 86} ${base - 182}`,
    stroke(2.6, 0.82, C.gold),
  );
  s += path(
    `M ${cx + 56} ${base - 182} L ${cx + 86} ${base - 182} L ${cx + 86} ${base - 150}`,
    stroke(2.6, 0.82, C.gold),
  );
  return s;
};

/** Screen, signal and tag — sales, branding, digital. */
const emblemBrand = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.42;
  let s = rect(cx - 96, cy - 84, 192, 132, stroke(2.6, 0.76));
  s += line(cx - 96, cy - 50, cx + 96, cy - 50, stroke(1.6, 0.36));
  s += line(cx - 30, cy + 48, cx - 30, cy + 76, stroke(2, 0.5));
  s += line(cx + 30, cy + 48, cx + 30, cy + 76, stroke(2, 0.5));
  s += line(cx - 66, cy + 76, cx + 66, cy + 76, stroke(2.2, 0.6));
  // broadcast arcs
  for (let i = 1; i <= 3; i++) {
    const r = 26 + i * 20;
    s += path(
      `M ${cx - r * 0.7} ${cy - 96 - r * 0.2} A ${r} ${r} 0 0 1 ${cx + r * 0.7} ${cy - 96 - r * 0.2}`,
      stroke(1.8, 0.5 - i * 0.1, C.gold),
    );
  }
  s += circle(cx, cy - 8, 22, stroke(1.8, 0.44));
  s += line(cx - 60, cy + 18, cx + 60, cy + 18, stroke(1.4, 0.26));
  return s;
};

/** Three linked pavilions — franchising and leasing. */
const emblemNetwork = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.44;
  const nodes = [
    [cx, cy - 86],
    [cx - 96, cy + 56],
    [cx + 96, cy + 56],
  ];
  let s = "";
  // links
  s += line(nodes[0][0], nodes[0][1], nodes[1][0], nodes[1][1], stroke(1.6, 0.34));
  s += line(nodes[0][0], nodes[0][1], nodes[2][0], nodes[2][1], stroke(1.6, 0.34));
  s += line(nodes[1][0], nodes[1][1], nodes[2][0], nodes[2][1], stroke(1.6, 0.34));
  nodes.forEach(([nx, ny], i) => {
    const sz = i === 0 ? 46 : 38;
    s += path(
      `M ${nx - sz} ${ny + sz * 0.7} L ${nx - sz} ${ny - sz * 0.1} L ${nx} ${ny - sz * 0.8} L ${nx + sz} ${ny - sz * 0.1} L ${nx + sz} ${ny + sz * 0.7} Z`,
      stroke(2.4, 0.74),
    );
    s += rect(nx - sz * 0.3, ny + sz * 0.18, sz * 0.6, sz * 0.52, stroke(1.4, 0.34));
    s += circle(nx, ny, sz + 16, `fill="${C.gold}" fill-opacity="0.04"`);
  });
  return s;
};

/** Five stars over a plaque — classification and rating. */
const emblemStars = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.4;
  let s = "";
  for (let i = 0; i < 5; i++) {
    s += star(cx - 144 + i * 72, cy - 56, 28, stroke(2.2, 0.8, C.gold));
  }
  s += rect(cx - 112, cy + 10, 224, 96, stroke(2.6, 0.72));
  s += rect(cx - 96, cy + 26, 192, 64, stroke(1.4, 0.28));
  s += line(cx - 64, cy + 50, cx + 64, cy + 50, stroke(1.6, 0.34));
  s += line(cx - 40, cy + 70, cx + 40, cy + 70, stroke(1.6, 0.26));
  s += path(`M ${cx - 20} ${cy + 106} L ${cx} ${cy + 132} L ${cx + 20} ${cy + 106}`, stroke(2, 0.5));
  return s;
};

/** Marquee and bunting — events and catering. */
const emblemMarquee = (w, h) => {
  const cx = w / 2;
  const base = h * 0.58;
  let s = path(
    `M ${cx - 130} ${base} L ${cx - 130} ${base - 58} Q ${cx} ${base - 168} ${cx + 130} ${base - 58} L ${cx + 130} ${base} Z`,
    stroke(2.6, 0.76),
  );
  s += path(`M ${cx - 130} ${base - 58} Q ${cx} ${base - 168} ${cx + 130} ${base - 58}`, stroke(2, 0.5));
  s += line(cx, base - 164, cx, base - 196, stroke(2, 0.56));
  s += path(`M ${cx} ${base - 196} L ${cx + 48} ${base - 184} L ${cx} ${base - 172} Z`, stroke(2, 0.6, C.gold));
  // scallops along the valance
  for (let i = 0; i < 6; i++) {
    const sx = cx - 120 + i * 48;
    s += path(`M ${sx} ${base - 46} Q ${sx + 24} ${base - 20} ${sx + 48} ${base - 46}`, stroke(1.6, 0.36));
  }
  s += line(cx - 150, base, cx + 150, base, stroke(2.4, 0.7));
  // cloche
  s += path(`M ${cx - 62} ${base + 92} Q ${cx - 62} ${base + 30} ${cx} ${base + 30} Q ${cx + 62} ${base + 30} ${cx + 62} ${base + 92} Z`, stroke(2.2, 0.6));
  s += line(cx - 80, base + 92, cx + 80, base + 92, stroke(2.2, 0.6));
  s += circle(cx, base + 20, 9, stroke(1.8, 0.5));
  return s;
};

/* ------------------------------------------------------- gallery squares */

/** Wine glass. */
const motifGlass = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(
    `M ${cx - 54} ${cy - 92} Q ${cx - 54} ${cy + 10} ${cx} ${cy + 10} Q ${cx + 54} ${cy + 10} ${cx + 54} ${cy - 92} Z`,
    stroke(2.6, 0.78),
  );
  s += line(cx - 54, cy - 60, cx + 54, cy - 60, stroke(1.4, 0.3));
  s += line(cx, cy + 10, cx, cy + 84, stroke(2.4, 0.7));
  s += line(cx - 40, cy + 84, cx + 40, cy + 84, stroke(2.6, 0.78));
  return s;
};

/** Cup and saucer. */
const motifCup = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(
    `M ${cx - 58} ${cy - 40} L ${cx - 50} ${cy + 36} Q ${cx - 46} ${cy + 58} ${cx} ${cy + 58} Q ${cx + 46} ${cy + 58} ${cx + 50} ${cy + 36} L ${cx + 58} ${cy - 40} Z`,
    stroke(2.6, 0.78),
  );
  s += line(cx - 60, cy - 40, cx + 60, cy - 40, stroke(2, 0.5));
  s += path(`M ${cx + 58} ${cy - 22} Q ${cx + 110} ${cy - 10} ${cx + 70} ${cy + 24}`, stroke(2.4, 0.7));
  s += line(cx - 92, cy + 76, cx + 92, cy + 76, stroke(2.6, 0.78));
  // steam
  for (const dx of [-22, 0, 22]) {
    s += path(`M ${cx + dx} ${cy - 66} Q ${cx + dx + 14} ${cy - 90} ${cx + dx} ${cy - 112}`, stroke(1.8, 0.34, C.gold));
  }
  return s;
};

/** Place setting from above. */
const motifSetting = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = circle(cx, cy, 86, stroke(2.6, 0.74));
  s += circle(cx, cy, 58, stroke(1.6, 0.36));
  s += circle(cx, cy, 24, stroke(1.2, 0.22));
  // fork
  s += line(cx - 124, cy - 46, cx - 124, cy + 54, stroke(2.2, 0.66));
  for (const dx of [-10, 0, 10]) s += line(cx - 124 + dx, cy - 46, cx - 124 + dx, cy - 14, stroke(1.6, 0.5));
  // knife
  s += line(cx + 124, cy - 46, cx + 124, cy + 54, stroke(2.2, 0.66));
  s += path(`M ${cx + 124} ${cy - 46} Q ${cx + 136} ${cy - 24} ${cx + 124} ${cy - 2}`, stroke(1.8, 0.5));
  return s;
};

/** Arch with a crescent moon inside. */
const motifArch = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = arch(cx - 92, cy - 118, 184, 236, stroke(2.6, 0.74));
  s += arch(cx - 68, cy - 94, 136, 212, stroke(1.6, 0.34));
  s += circle(cx, cy - 26, 40, stroke(2, 0.62, C.gold));
  s += circle(cx + 20, cy - 36, 38, `fill="${C.ground}"`);
  s += line(cx - 124, cy + 118, cx + 124, cy + 118, stroke(2.4, 0.7));
  return s;
};

/** Cloche with rising lines. */
const motifCloche = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(
    `M ${cx - 96} ${cy + 46} Q ${cx - 96} ${cy - 66} ${cx} ${cy - 66} Q ${cx + 96} ${cy - 66} ${cx + 96} ${cy + 46} Z`,
    stroke(2.6, 0.78),
  );
  s += line(cx - 118, cy + 46, cx + 118, cy + 46, stroke(2.6, 0.78));
  s += circle(cx, cy - 80, 12, stroke(2.2, 0.68));
  s += line(cx - 56, cy + 10, cx + 56, cy + 10, stroke(1.4, 0.24));
  for (const dx of [-34, 0, 34]) {
    s += path(`M ${cx + dx} ${cy - 108} Q ${cx + dx + 16} ${cy - 132} ${cx + dx} ${cy - 156}`, stroke(1.8, 0.3, C.gold));
  }
  return s;
};

/** Gallery square: faint ring, scaled motif, hairline baseline. */
const TILE_K = 2.5;

const tile = (w, h, motifFn, seed) => {
  let s = rings(w / 2, h / 2, w * 0.3, w * 0.07, 3, 0.16);
  s += circle(w / 2, h / 2, w * 0.3, `fill="${C.gold}" fill-opacity="0.04"`);
  s += scaleAround(
    w / 2,
    h / 2,
    TILE_K,
    atScale(TILE_K, () => motifFn(w, h)),
  );
  s += line(w * 0.3, h * 0.9, w * 0.7, h * 0.9, stroke(1.6, 0.3));
  s += speckle(seed, w, h, 60);
  return s;
};

/* ------------------------------------------------------------- registry */

const S = 1000; // service plate width
const SH = 1250; // service plate height
const G = 900; // gallery square

const assets = [
  { name: "hero", w: 2000, h: 1250, draw: heroScene, seed: 5 },
  { name: "banner-wide", w: 1920, h: 1000, draw: banquetScene, seed: 9 },
  { name: "portrait-arch", w: 900, h: 1200, draw: windowScene, seed: 13 },

  { name: "svc-recruitment", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemBell(w, h), 21) },
  { name: "svc-hr", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemDoc(w, h), 23) },
  { name: "svc-training", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemToque(w, h), 27) },
  { name: "svc-projects", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemBuild(w, h), 31) },
  { name: "svc-turnaround", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemChart(w, h), 35) },
  { name: "svc-marketing", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemBrand(w, h), 39) },
  { name: "svc-franchise", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemNetwork(w, h), 43) },
  { name: "svc-rating", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemStars(w, h), 47) },
  { name: "svc-events", w: S, h: SH, draw: (w, h) => plate(w, h, () => emblemMarquee(w, h), 51) },

  { name: "g-glass", w: G, h: G, draw: (w, h) => tile(w, h, motifGlass, 61) },
  { name: "g-cup", w: G, h: G, draw: (w, h) => tile(w, h, motifCup, 67) },
  { name: "g-setting", w: G, h: G, draw: (w, h) => tile(w, h, motifSetting, 71) },
  { name: "g-arch", w: G, h: G, draw: (w, h) => tile(w, h, motifArch, 73) },
  { name: "g-cloche", w: G, h: G, draw: (w, h) => tile(w, h, motifCloche, 79) },
];

/* ------------------------------------------------------------------- run */

await mkdir(OUT, { recursive: true });

let total = 0;
for (const a of assets) {
  const svg = doc(a.w, a.h, a.draw(a.w, a.h), a.seed ?? 3);
  const file = join(OUT, `${a.name}.webp`);
  const info = await sharp(Buffer.from(svg), { density: 144 })
    .resize(a.w, a.h, { fit: "cover" })
    .webp({ quality: 88, effort: 5 })
    .toFile(file);
  total += info.size;
  console.log(
    `  ${a.name.padEnd(18)} ${String(a.w).padStart(4)}x${String(a.h).padEnd(5)} ${(info.size / 1024).toFixed(0)} kB`,
  );
}

// Keep one SVG on disk as a reference for the drawing style.
await writeFile(join(OUT, "_sample.svg"), doc(G, G, tile(G, G, motifArch, 73), 73), "utf8");

console.log(`\n${assets.length} images, ${(total / 1024).toFixed(0)} kB total`);
