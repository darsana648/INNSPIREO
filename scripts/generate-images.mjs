/**
 * Generates the site's imagery as original vector artwork, then rasterises
 * it to WebP with sharp.
 *
 *   node scripts/generate-images.mjs
 *
 * Everything is drawn from scratch here — no third-party or client assets.
 * The visual language follows the site's design tokens: deep viridian ground,
 * gold line work, arch motifs and fine grain.
 *
 * Edit a scene below and re-run to regenerate. Output: public/images/*.webp
 */

import { mkdir } from "node:fs/promises";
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
  warm: "#d9b68c", // candle / lamp light
};

/* ------------------------------------------------------------- primitives */

/**
 * Global stroke multiplier. Art authored at a convenient size and then scaled
 * by a transform would thicken its strokes; drawing it with SW = 1/k keeps the
 * final line weight even across every image.
 */
let SW = 1;

const stroke = (w = 2, o = 0.75, color = C.rule) =>
  `fill="none" stroke="${color}" stroke-opacity="${o}" stroke-width="${(w * SW).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"`;

const fill = (color = C.gold, o = 0.1) => `fill="${color}" fill-opacity="${o}"`;

/** Draw `fn` with strokes pre-divided by `k`, for art about to be scaled by k. */
const atScale = (k, fn) => {
  const prev = SW;
  SW = prev / k;
  const out = fn();
  SW = prev;
  return out;
};

const scaleAround = (cx, cy, k, content) =>
  `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${content}</g>`;

const line = (x1, y1, x2, y2, a = stroke()) =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ${a}/>`;

const circle = (cx, cy, r, a = stroke()) =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" ${a}/>`;

const ellipse = (cx, cy, rx, ry, a = stroke()) =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" ${a}/>`;

const rect = (x, y, w, h, a = stroke()) =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" ${a}/>`;

const path = (d, a = stroke()) => `<path d="${d}" ${a}/>`;

/** Arch: flat sides rising to a semicircular head. `y` is the very top. */
const arch = (x, y, w, h, a = stroke()) => {
  const r = w / 2;
  return path(
    `M ${x} ${y + h} L ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w} ${y + h}`,
    a,
  );
};

const star = (cx, cy, r, a = stroke()) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.4;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(ang) * rad).toFixed(2)} ${(cy + Math.sin(ang) * rad).toFixed(2)}`);
  }
  return path(`M ${pts.join(" L ")} Z`, a);
};

/** Small diamond ornament with side rules — used to break up empty space. */
const fleuron = (cx, cy, s, o = 0.5) => {
  const a = stroke(1.6, o);
  return (
    path(`M ${cx} ${cy - s} L ${cx + s * 0.55} ${cy} L ${cx} ${cy + s} L ${cx - s * 0.55} ${cy} Z`, a) +
    circle(cx, cy, s * 0.22, fill(C.gold, o * 0.9)) +
    line(cx - s * 3.4, cy, cx - s * 1.1, cy, stroke(1.2, o * 0.6)) +
    line(cx + s * 1.1, cy, cx + s * 3.4, cy, stroke(1.2, o * 0.6))
  );
};

/** L-shaped brackets at the four corners of a box. */
const corners = (x, y, w, h, len, o = 0.4) => {
  const a = stroke(1.6, o);
  return (
    path(`M ${x} ${y + len} L ${x} ${y} L ${x + len} ${y}`, a) +
    path(`M ${x + w - len} ${y} L ${x + w} ${y} L ${x + w} ${y + len}`, a) +
    path(`M ${x + w} ${y + h - len} L ${x + w} ${y + h} L ${x + w - len} ${y + h}`, a) +
    path(`M ${x + len} ${y + h} L ${x} ${y + h} L ${x} ${y + h - len}`, a)
  );
};

/** Diagonal hatching inside a clipped box — adds texture without noise. */
let clipSeq = 0;
const hatch = (x, y, w, h, gap = 22, o = 0.1) => {
  const id = `hx${clipSeq++}`;
  let lines = "";
  for (let i = -h; i < w + h; i += gap) {
    lines += line(x + i, y + h, x + i + h, y, stroke(1, o));
  }
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${lines}</g>`;
};

const palm = (x, y, h, spread, a = stroke(2, 0.5)) => {
  let s = line(x, y, x, y - h, a);
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const dir = t < 0.5 ? -1 : 1;
    const ang = (t - 0.5) * 2;
    const tipX = x + dir * spread * Math.abs(ang) * 1.1 + ang * spread * 0.3;
    const tipY = y - h - spread * 0.35 + Math.abs(ang) * spread * 0.55;
    s += path(`M ${x} ${y - h} Q ${x + (tipX - x) * 0.45} ${y - h - spread * 0.5} ${tipX} ${tipY}`, a);
  }
  return s;
};

const bars = (x, y, w, h, n, a = stroke(1.6, 0.5)) => {
  let s = "";
  for (let i = 0; i <= n; i++) s += line(x + (w / n) * i, y, x + (w / n) * i, y + h, a);
  return s;
};

const rings = (cx, cy, r0, step, n, base = 0.3) => {
  let s = "";
  for (let i = 0; i < n; i++) s += circle(cx, cy, r0 + step * i, stroke(1.5, base * (1 - i / n)));
  return s;
};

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

/* ------------------------------------------------- restaurant furniture */

/** Wine or water glass standing on `by`. `s` sets overall height. */
const wineGlass = (x, by, s, a = stroke(2, 0.6)) => {
  const bw = s * 0.26;
  const bh = s * 0.42;
  const stem = s * 0.36;
  const foot = s * 0.24;
  return (
    path(
      `M ${x - bw} ${by - stem - bh} Q ${x - bw} ${by - stem} ${x} ${by - stem} Q ${x + bw} ${by - stem} ${x + bw} ${by - stem - bh} Z`,
      a,
    ) +
    line(x, by - stem, x, by, a) +
    line(x - foot, by, x + foot, by, a)
  );
};

/** Wine bottle standing on `by`. */
const bottle = (x, by, w, h, a = stroke(2, 0.62)) => {
  const nw = w * 0.3;
  return (
    path(
      `M ${x - w / 2} ${by} L ${x - w / 2} ${by - h * 0.55} Q ${x - w / 2} ${by - h * 0.7} ${x - nw / 2} ${by - h * 0.78} L ${x - nw / 2} ${by - h} L ${x + nw / 2} ${by - h} L ${x + nw / 2} ${by - h * 0.78} Q ${x + w / 2} ${by - h * 0.7} ${x + w / 2} ${by - h * 0.55} L ${x + w / 2} ${by} Z`,
      a,
    ) +
    line(x - nw / 2, by - h * 0.92, x + nw / 2, by - h * 0.92, stroke(1.4, 0.34)) +
    rect(x - w * 0.34, by - h * 0.44, w * 0.68, h * 0.24, stroke(1.3, 0.3))
  );
};

/** Place setting seen from the front: charger, plate, cutlery, napkin. */
const setting = (x, by, s, a = stroke(2, 0.56)) => {
  let g = ellipse(x, by, s * 1.0, s * 0.3, a);
  g += ellipse(x, by - s * 0.05, s * 0.68, s * 0.2, stroke(1.4, 0.34));
  g += ellipse(x, by - s * 0.08, s * 0.3, s * 0.09, stroke(1.1, 0.22));
  // cutlery either side
  g += line(x - s * 1.5, by - s * 0.3, x - s * 1.5, by + s * 0.12, stroke(1.7, 0.42));
  g += line(x - s * 1.68, by - s * 0.3, x - s * 1.68, by - s * 0.06, stroke(1.3, 0.32));
  g += line(x + s * 1.5, by - s * 0.3, x + s * 1.5, by + s * 0.12, stroke(1.7, 0.42));
  g += path(`M ${x + s * 1.5} ${by - s * 0.3} Q ${x + s * 1.66} ${by - s * 0.16} ${x + s * 1.5} ${by - s * 0.02}`, stroke(1.3, 0.32));
  return g;
};

/** Chair back rising behind the table line. */
const chair = (x, by, w, h, a = stroke(2, 0.34)) =>
  arch(x - w / 2, by - h, w, h, a) + bars(x - w / 2 + w * 0.16, by - h * 0.62, w * 0.68, h * 0.5, 4, stroke(1.2, 0.22));

/** Small vase with stems. */
const floral = (x, by, s, a = stroke(2, 0.55)) => {
  let g = path(
    `M ${x - s * 0.3} ${by - s * 0.9} L ${x - s * 0.22} ${by - s * 0.2} Q ${x - s * 0.2} ${by} ${x} ${by} Q ${x + s * 0.2} ${by} ${x + s * 0.22} ${by - s * 0.2} L ${x + s * 0.3} ${by - s * 0.9} Z`,
    a,
  );
  for (const [dx, dy] of [[-0.62, -1.9], [0, -2.25], [0.62, -1.9], [-0.3, -2.1], [0.3, -2.1]]) {
    g += path(`M ${x} ${by - s * 0.9} Q ${x + s * dx * 0.5} ${by + s * dy * 0.5} ${x + s * dx} ${by + s * dy}`, stroke(1.4, 0.4));
    g += circle(x + s * dx, by + s * dy, s * 0.16, stroke(1.5, 0.5, C.gold));
  }
  return g;
};

/** Lit candle. */
const candle = (x, by, h, a = stroke(2.2, 0.55)) =>
  line(x, by, x, by - h, a) +
  path(`M ${x} ${by - h - 4} Q ${x + 9} ${by - h - 20} ${x} ${by - h - 38} Q ${x - 9} ${by - h - 20} ${x} ${by - h - 4} Z`, stroke(2, 0.72, C.warm)) +
  circle(x, by - h - 22, 34, fill(C.warm, 0.07));

/** Pendant lamp hanging from `top`, shade centred at `y`. */
const pendant = (x, top, y, r, a = stroke(2.4, 0.6)) =>
  line(x, top, x, y - r * 0.55, stroke(1.6, 0.4)) +
  path(`M ${x - r} ${y + r * 0.42} Q ${x} ${y - r * 0.62} ${x + r} ${y + r * 0.42} Z`, a) +
  line(x - r, y + r * 0.42, x + r, y + r * 0.42, stroke(1.6, 0.4)) +
  circle(x, y + r * 0.72, r * 0.1, fill(C.warm, 0.6)) +
  circle(x, y + r * 0.4, r * 1.7, fill(C.warm, 0.055));

/** Row of bottles on a shelf. */
const shelf = (x, y, w, n, seed = 1) => {
  let s = line(x, y, x + w, y, stroke(1.8, 0.45));
  let rnd = seed;
  for (let i = 0; i < n; i++) {
    rnd = (rnd * 16807) % 2147483647;
    const h = 38 + (rnd % 22);
    s += bottle(x + (w / n) * (i + 0.5), y - 2, 14, h, stroke(1.5, 0.4));
  }
  return s;
};

/* ----------------------------------------------------------------- wrapper */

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
      <stop offset="100%" stop-color="${C.deep}" stop-opacity="0.45"/>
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

/**
 * Premium fine-dining room: a back bar of arches and bottles, a row of
 * pendants, and a fully dressed table in the foreground.
 */
const restaurantScene = (w, h) => {
  const floor = h * 0.63;
  const top = h * 0.14;
  let s = "";

  // --- back wall: arcade with bar shelving ------------------------------
  const n = 5;
  const gap = w * 0.012;
  const aw = (w * 0.9 - gap * (n - 1)) / n;
  const x0 = w * 0.05;
  for (let i = 0; i < n; i++) {
    const ax = x0 + i * (aw + gap);
    s += arch(ax, top, aw, floor - top, stroke(2.2, 0.4));
    s += arch(ax + aw * 0.07, top + 16, aw * 0.86, floor - top - 16, stroke(1.1, 0.16));
    s += hatch(ax + aw * 0.07, top + aw * 0.5, aw * 0.86, floor - top - aw * 0.5 - 16, 26, 0.07);

    if (i === 0 || i === n - 1) {
      // bottle shelving in the outer bays
      for (let r = 0; r < 3; r++) {
        s += shelf(ax + aw * 0.14, floor - 60 - r * 86, aw * 0.72, 5, 7 + i * 13 + r);
      }
    } else if (i === 2) {
      // central mirror with glazing bars
      s += arch(ax + aw * 0.16, top + 34, aw * 0.68, floor - top - 60, stroke(1.6, 0.3));
      s += bars(ax + aw * 0.16, top + aw * 0.4, aw * 0.68, floor - top - aw * 0.4 - 60, 3, stroke(1, 0.16));
      s += line(ax + aw * 0.16, floor - 180, ax + aw * 0.84, floor - 180, stroke(1, 0.16));
    } else {
      // banquette seating silhouette
      s += path(
        `M ${ax + aw * 0.14} ${floor} L ${ax + aw * 0.14} ${floor - 140} Q ${ax + aw * 0.5} ${floor - 196} ${ax + aw * 0.86} ${floor - 140} L ${ax + aw * 0.86} ${floor}`,
        stroke(2, 0.38),
      );
      s += bars(ax + aw * 0.22, floor - 150, aw * 0.56, 110, 4, stroke(1.2, 0.2));
      s += line(ax + aw * 0.1, floor - 230, ax + aw * 0.9, floor - 230, stroke(1.4, 0.24));
    }
  }
  // cornice
  s += line(x0 - 20, top - 16, x0 + w * 0.9 + 20, top - 16, stroke(2.2, 0.46));
  s += line(x0 - 34, top - 36, x0 + w * 0.9 + 34, top - 36, stroke(1.4, 0.26));
  s += line(0, floor, w, floor, stroke(2.2, 0.5));

  // --- pendants ---------------------------------------------------------
  for (let i = 0; i < 4; i++) {
    s += pendant(w * 0.185 + i * w * 0.21, h * 0.03, h * 0.215, 54);
  }

  // --- foreground table -------------------------------------------------
  const ty = h * 0.76; // table top edge
  s += path(`M ${w * 0.04} ${ty} L ${w * 0.96} ${ty} L ${w} ${h} L ${0} ${h} Z`, fill(C.deep, 0.28));
  s += line(w * 0.04, ty, w * 0.96, ty, stroke(3, 0.78));
  s += line(w * 0.02, ty + 30, w * 0.98, ty + 30, stroke(1.5, 0.32));
  s += line(w * 0.12, ty + 84, w * 0.88, ty + 84, stroke(1.2, 0.2));

  // dressed settings — brighter than the room behind them
  for (const cx of [w * 0.17, w * 0.38, w * 0.62, w * 0.83]) {
    s += setting(cx, ty - 12, 48, stroke(2.2, 0.72));
    s += wineGlass(cx - 78, ty - 18, 116, stroke(2.1, 0.68));
    s += wineGlass(cx - 108, ty - 18, 96, stroke(1.8, 0.5));
  }

  // centrepiece: bottle, candles, flowers
  s += bottle(w * 0.5, ty - 16, 48, 178, stroke(2.3, 0.78));
  s += candle(w * 0.44, ty - 18, 110, stroke(2.4, 0.7));
  s += candle(w * 0.56, ty - 18, 110, stroke(2.4, 0.7));
  s += floral(w * 0.285, ty - 16, 48, stroke(2.1, 0.68));
  s += floral(w * 0.715, ty - 16, 48, stroke(2.1, 0.68));

  s += speckle(11, w, h, 180);
  return s;
};

/** Long banquet table under pendant lights, arcaded wall behind. */
const banquetScene = (w, h) => {
  const floor = h * 0.62;
  const ty = h * 0.7;
  const tb = h * 0.93;
  let s = "";

  for (let i = 0; i < 5; i++) {
    const ax = w * 0.07 + i * w * 0.176;
    const awd = w * 0.13;
    s += arch(ax, h * 0.12, awd, floor - h * 0.12, stroke(2.2, 0.38));
    s += arch(ax + awd * 0.1, h * 0.145, awd * 0.8, floor - h * 0.145, stroke(1.2, 0.18));
    s += hatch(ax + awd * 0.1, h * 0.145 + awd * 0.4, awd * 0.8, floor - h * 0.145 - awd * 0.4, 24, 0.07);
    // wall sconce between bays
    if (i < 4) {
      const sx = ax + awd + w * 0.023;
      s += path(`M ${sx - 16} ${h * 0.4} Q ${sx} ${h * 0.355} ${sx + 16} ${h * 0.4} Z`, stroke(1.8, 0.5));
      s += circle(sx, h * 0.395, 40, fill(C.warm, 0.06));
      s += line(sx, h * 0.4, sx, h * 0.45, stroke(1.4, 0.3));
    }
  }
  s += line(0, floor, w, floor, stroke(2, 0.46));
  s += line(0, floor + 20, w, floor + 20, stroke(1.2, 0.18));

  for (let i = 0; i < 3; i++) s += pendant(w * 0.26 + i * w * 0.24, h * 0.04, h * 0.27, 60);

  // chairs behind the table
  for (let i = 0; i < 6; i++) s += chair(w * 0.12 + i * w * 0.152, ty + 4, 128, 96);

  // table
  s += path(`M ${w * 0.05} ${ty} L ${w * 0.95} ${ty} L ${w * 0.87} ${tb} L ${w * 0.13} ${tb} Z`, fill(C.deep, 0.45));
  s += path(`M ${w * 0.05} ${ty} L ${w * 0.95} ${ty} L ${w * 0.87} ${tb} L ${w * 0.13} ${tb} Z`, stroke(2.6, 0.64));
  s += line(w * 0.08, ty + (tb - ty) * 0.3, w * 0.92, ty + (tb - ty) * 0.3, stroke(1.4, 0.22));

  for (let i = 0; i < 5; i++) {
    const px = w * 0.185 + i * w * 0.158;
    s += setting(px, ty + (tb - ty) * 0.6, 42);
    s += wineGlass(px - 70, ty + (tb - ty) * 0.52, 96, stroke(1.7, 0.44));
  }
  for (const cx of [w * 0.34, w * 0.66]) s += candle(cx, ty - 4, 76);
  s += floral(w * 0.5, ty - 4, 40);

  s += speckle(29, w, h, 150);
  return s;
};

/** Tall arched window, drapery, sill still life and a side chair. */
const windowScene = (w, h) => {
  const aw = w * 0.58;
  const x = (w - aw) / 2;
  const sill = h * 0.78;
  let s = arch(x, h * 0.08, aw, sill - h * 0.08, stroke(2.6, 0.62));
  s += line(w / 2, h * 0.08, w / 2, sill, stroke(1.6, 0.3));
  for (let i = 1; i <= 4; i++) {
    s += line(x, h * 0.3 + i * h * 0.11, x + aw, h * 0.3 + i * h * 0.11, stroke(1.5, 0.24));
  }
  s += arch(x + aw * 0.09, h * 0.1, aw * 0.82, sill - h * 0.1, stroke(1.2, 0.18));
  s += hatch(x + aw * 0.09, h * 0.1 + aw * 0.42, aw * 0.82, sill - h * 0.1 - aw * 0.42, 24, 0.07);

  // drapery swags either side
  for (const dir of [-1, 1]) {
    const dx = w / 2 + dir * (aw / 2 + 16);
    s += path(`M ${dx} ${h * 0.1} Q ${dx + dir * 44} ${h * 0.4} ${dx - dir * 6} ${sill}`, stroke(2.2, 0.4));
    s += path(`M ${dx} ${h * 0.1} Q ${dx + dir * 18} ${h * 0.34} ${dx + dir * 2} ${h * 0.56}`, stroke(1.3, 0.22));
  }
  s += path(`M ${x - 16} ${h * 0.1} Q ${w / 2} ${h * 0.17} ${x + aw + 16} ${h * 0.1}`, stroke(2, 0.38));

  // sill and floor
  s += line(x - 52, sill, x + aw + 52, sill, stroke(2.6, 0.7));
  s += line(x - 26, sill + 22, x + aw + 26, sill + 22, stroke(1.4, 0.22));
  s += line(0, h * 0.9, w, h * 0.9, stroke(1.4, 0.2));

  // still life
  const by = sill;
  s += bottle(w * 0.5, by, 58, 196);
  for (const gx of [w * 0.3, w * 0.7]) s += wineGlass(gx, by, 150, stroke(2.1, 0.56));
  s += floral(w * 0.63, by, 34);
  s += candle(w * 0.37, by, 72);

  s += rings(w / 2, h * 0.34, aw * 0.6, 44, 3, 0.14);
  s += fleuron(w / 2, h * 0.94, 11, 0.4);
  s += speckle(47, w, h, 110);
  return s;
};

/* ------------------------------------------------- service / motif plates */

const PLATE_K = 2.3;

/** Shared service layout: arch, rings, ornament, a scaled emblem. */
const plate = (w, h, emblemFn, seed) => {
  let s = arch(w * 0.09, h * 0.07, w * 0.82, h * 0.74, stroke(2.2, 0.3));
  s += arch(w * 0.125, h * 0.095, w * 0.75, h * 0.715, stroke(1.1, 0.16));
  s += hatch(w * 0.125, h * 0.095 + w * 0.375, w * 0.75, h * 0.6, 26, 0.07);
  s += circle(w / 2, h * 0.44, w * 0.36, fill(C.gold, 0.05));
  s += rings(w / 2, h * 0.44, w * 0.38, w * 0.05, 3, 0.18);
  s += corners(w * 0.07, h * 0.05, w * 0.86, h * 0.9, w * 0.07, 0.34);
  s += scaleAround(w / 2, h * 0.44, PLATE_K, atScale(PLATE_K, emblemFn));
  s += fleuron(w / 2, h * 0.805, 13, 0.52);
  s += line(w * 0.18, h * 0.87, w * 0.82, h * 0.87, stroke(1.8, 0.4));
  s += line(w * 0.31, h * 0.9, w * 0.69, h * 0.9, stroke(1.4, 0.22));
  s += speckle(seed, w, h, 110);
  return s;
};

const emblemBell = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.44;
  let s = path(`M ${cx - 92} ${cy + 46} Q ${cx - 92} ${cy - 62} ${cx} ${cy - 62} Q ${cx + 92} ${cy - 62} ${cx + 92} ${cy + 46} Z`, stroke(2.6, 0.8));
  s += line(cx - 112, cy + 46, cx + 112, cy + 46, stroke(2.6, 0.8));
  s += path(`M ${cx - 60} ${cy + 16} Q ${cx} ${cy - 10} ${cx + 60} ${cy + 16}`, stroke(1.4, 0.3));
  s += circle(cx, cy - 74, 11, stroke(2.2, 0.7));
  s += circle(cx - 6, cy + 104, 17, stroke(2.2, 0.62));
  s += line(cx + 11, cy + 104, cx + 86, cy + 104, stroke(2.2, 0.62));
  s += line(cx + 70, cy + 104, cx + 70, cy + 120, stroke(2.2, 0.62));
  s += line(cx + 86, cy + 104, cx + 86, cy + 122, stroke(2.2, 0.62));
  return s;
};

const emblemDoc = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.42;
  let s = path(`M ${cx - 76} ${cy - 104} L ${cx + 44} ${cy - 104} L ${cx + 76} ${cy - 70} L ${cx + 76} ${cy + 104} L ${cx - 76} ${cy + 104} Z`, stroke(2.6, 0.78));
  s += path(`M ${cx + 44} ${cy - 104} L ${cx + 44} ${cy - 70} L ${cx + 76} ${cy - 70}`, stroke(2, 0.5));
  for (let i = 0; i < 6; i++) {
    const wq = i % 2 === 0 ? 100 : 68;
    s += line(cx - 52, cy - 50 + i * 24, cx - 52 + wq, cy - 50 + i * 24, stroke(1.6, 0.32));
  }
  s += circle(cx + 54, cy + 86, 30, stroke(2.2, 0.68));
  s += circle(cx + 54, cy + 86, 22, stroke(1.2, 0.3));
  s += star(cx + 54, cy + 86, 14, stroke(1.6, 0.52));
  return s;
};

const emblemToque = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.4;
  let s = path(
    `M ${cx - 74} ${cy + 34} L ${cx - 74} ${cy - 14} Q ${cx - 110} ${cy - 30} ${cx - 82} ${cy - 62} Q ${cx - 74} ${cy - 102} ${cx - 26} ${cy - 90} Q ${cx} ${cy - 118} ${cx + 26} ${cy - 90} Q ${cx + 74} ${cy - 102} ${cx + 82} ${cy - 62} Q ${cx + 110} ${cy - 30} ${cx + 74} ${cy - 14} L ${cx + 74} ${cy + 34} Z`,
    stroke(2.6, 0.78),
  );
  s += line(cx - 74, cy - 14, cx + 74, cy - 14, stroke(1.8, 0.42));
  s += line(cx - 74, cy + 10, cx + 74, cy + 10, stroke(1.2, 0.24));
  s += path(
    `M ${cx - 96} ${cy + 72} Q ${cx - 48} ${cy + 58} ${cx} ${cy + 76} Q ${cx + 48} ${cy + 58} ${cx + 96} ${cy + 72} L ${cx + 96} ${cy + 128} Q ${cx + 48} ${cy + 112} ${cx} ${cy + 130} Q ${cx - 48} ${cy + 112} ${cx - 96} ${cy + 128} Z`,
    stroke(2.4, 0.72),
  );
  s += line(cx, cy + 76, cx, cy + 130, stroke(1.6, 0.42));
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      s += line(cx + sgn * 24, cy + 86 + i * 14, cx + sgn * 80, cy + 84 + i * 14, stroke(1.1, 0.2));
    }
  }
  return s;
};

const emblemBuild = (w, h) => {
  const cx = w / 2;
  const base = h * 0.62;
  let s = rect(cx - 86, base - 150, 112, 150, stroke(2.4, 0.76));
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 3; c++) s += rect(cx - 72 + c * 34, base - 136 + r * 34, 20, 20, stroke(1.4, 0.32));
  s += line(cx + 62, base, cx + 62, base - 226, stroke(2.4, 0.68));
  s += line(cx + 4, base - 226, cx + 122, base - 226, stroke(2.4, 0.68));
  s += line(cx + 62, base - 226, cx + 30, base - 196, stroke(1.6, 0.4));
  s += line(cx + 62, base - 226, cx + 100, base - 196, stroke(1.6, 0.4));
  s += line(cx + 26, base - 226, cx + 26, base - 170, stroke(1.6, 0.46));
  s += rect(cx + 12, base - 170, 28, 22, stroke(1.8, 0.5));
  s += line(cx - 104, base, cx + 136, base, stroke(2.4, 0.72));
  s += line(cx - 112, base + 16, cx + 144, base + 16, stroke(1.2, 0.24));
  return s;
};

const emblemChart = (w, h) => {
  const cx = w / 2;
  const base = h * 0.56;
  let s = line(cx - 104, base, cx + 104, base, stroke(2.4, 0.72));
  s += line(cx - 104, base, cx - 104, base - 176, stroke(2.4, 0.72));
  for (let i = 1; i <= 3; i++) s += line(cx - 104, base - i * 44, cx + 104, base - i * 44, stroke(1, 0.16));
  [46, 80, 118, 156].forEach((bh, i) => {
    s += rect(cx - 82 + i * 46, base - bh, 30, bh, stroke(2, 0.6));
    s += rect(cx - 82 + i * 46, base - bh, 30, bh, fill(C.gold, 0.05));
  });
  s += path(`M ${cx - 86} ${base - 62} L ${cx - 24} ${base - 96} L ${cx + 22} ${base - 128} L ${cx + 86} ${base - 182}`, stroke(2.6, 0.84, C.gold));
  s += path(`M ${cx + 56} ${base - 182} L ${cx + 86} ${base - 182} L ${cx + 86} ${base - 150}`, stroke(2.6, 0.84, C.gold));
  return s;
};

const emblemBrand = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.42;
  let s = rect(cx - 96, cy - 84, 192, 132, stroke(2.6, 0.78));
  s += line(cx - 96, cy - 50, cx + 96, cy - 50, stroke(1.6, 0.38));
  s += circle(cx - 84, cy - 67, 4, fill(C.gold, 0.5));
  s += circle(cx - 70, cy - 67, 4, fill(C.gold, 0.35));
  s += line(cx - 30, cy + 48, cx - 30, cy + 76, stroke(2, 0.5));
  s += line(cx + 30, cy + 48, cx + 30, cy + 76, stroke(2, 0.5));
  s += line(cx - 66, cy + 76, cx + 66, cy + 76, stroke(2.2, 0.62));
  for (let i = 1; i <= 3; i++) {
    const r = 26 + i * 20;
    s += path(`M ${cx - r * 0.7} ${cy - 96 - r * 0.2} A ${r} ${r} 0 0 1 ${cx + r * 0.7} ${cy - 96 - r * 0.2}`, stroke(1.8, 0.5 - i * 0.1, C.gold));
  }
  s += circle(cx, cy - 8, 24, stroke(1.8, 0.46));
  s += path(`M ${cx - 9} ${cy - 20} L ${cx + 13} ${cy - 8} L ${cx - 9} ${cy + 4} Z`, stroke(1.6, 0.42));
  return s;
};

const emblemNetwork = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.44;
  const nodes = [
    [cx, cy - 86],
    [cx - 96, cy + 56],
    [cx + 96, cy + 56],
  ];
  let s =
    line(nodes[0][0], nodes[0][1], nodes[1][0], nodes[1][1], stroke(1.6, 0.36)) +
    line(nodes[0][0], nodes[0][1], nodes[2][0], nodes[2][1], stroke(1.6, 0.36)) +
    line(nodes[1][0], nodes[1][1], nodes[2][0], nodes[2][1], stroke(1.6, 0.36));
  nodes.forEach(([nx, ny], i) => {
    const sz = i === 0 ? 46 : 38;
    s += path(`M ${nx - sz} ${ny + sz * 0.7} L ${nx - sz} ${ny - sz * 0.1} L ${nx} ${ny - sz * 0.8} L ${nx + sz} ${ny - sz * 0.1} L ${nx + sz} ${ny + sz * 0.7} Z`, stroke(2.4, 0.76));
    s += rect(nx - sz * 0.3, ny + sz * 0.18, sz * 0.6, sz * 0.52, stroke(1.4, 0.36));
    s += circle(nx, ny - sz * 0.22, sz * 0.16, fill(C.gold, 0.4));
    s += circle(nx, ny, sz + 18, fill(C.gold, 0.04));
  });
  return s;
};

const emblemStars = (w, h) => {
  const cx = w / 2;
  const cy = h * 0.4;
  let s = "";
  for (let i = 0; i < 5; i++) {
    s += star(cx - 144 + i * 72, cy - 56, 28, stroke(2.2, 0.82, C.gold));
    s += star(cx - 144 + i * 72, cy - 56, 28, fill(C.gold, 0.08));
  }
  s += rect(cx - 112, cy + 10, 224, 96, stroke(2.6, 0.74));
  s += rect(cx - 96, cy + 26, 192, 64, stroke(1.4, 0.3));
  s += line(cx - 64, cy + 50, cx + 64, cy + 50, stroke(1.6, 0.36));
  s += line(cx - 40, cy + 70, cx + 40, cy + 70, stroke(1.6, 0.28));
  s += path(`M ${cx - 20} ${cy + 106} L ${cx} ${cy + 132} L ${cx + 20} ${cy + 106}`, stroke(2, 0.52));
  return s;
};

const emblemMarquee = (w, h) => {
  const cx = w / 2;
  const base = h * 0.58;
  let s = path(`M ${cx - 130} ${base} L ${cx - 130} ${base - 58} Q ${cx} ${base - 168} ${cx + 130} ${base - 58} L ${cx + 130} ${base} Z`, stroke(2.6, 0.78));
  s += path(`M ${cx - 130} ${base - 58} Q ${cx} ${base - 168} ${cx + 130} ${base - 58}`, stroke(2, 0.5));
  s += line(cx, base - 164, cx, base - 198, stroke(2, 0.56));
  s += path(`M ${cx} ${base - 198} L ${cx + 48} ${base - 186} L ${cx} ${base - 174} Z`, stroke(2, 0.62, C.gold));
  for (let i = 0; i < 6; i++) {
    const sx = cx - 120 + i * 48;
    s += path(`M ${sx} ${base - 46} Q ${sx + 24} ${base - 20} ${sx + 48} ${base - 46}`, stroke(1.6, 0.38));
  }
  s += line(cx - 150, base, cx + 150, base, stroke(2.4, 0.72));
  s += path(`M ${cx - 62} ${base + 92} Q ${cx - 62} ${base + 30} ${cx} ${base + 30} Q ${cx + 62} ${base + 30} ${cx + 62} ${base + 92} Z`, stroke(2.2, 0.62));
  s += line(cx - 80, base + 92, cx + 80, base + 92, stroke(2.2, 0.62));
  s += circle(cx, base + 20, 9, stroke(1.8, 0.5));
  return s;
};

/* ------------------------------------------------------- gallery squares */

const TILE_K = 2.5;

const tile = (w, h, motifFn, seed) => {
  let s = rings(w / 2, h / 2, w * 0.3, w * 0.07, 3, 0.16);
  s += circle(w / 2, h / 2, w * 0.3, fill(C.gold, 0.04));
  s += corners(w * 0.08, h * 0.08, w * 0.84, h * 0.84, w * 0.08, 0.34);
  s += scaleAround(w / 2, h / 2, TILE_K, atScale(TILE_K, () => motifFn(w, h)));
  s += fleuron(w / 2, h * 0.86, 11, 0.45);
  s += speckle(seed, w, h, 80);
  return s;
};

const motifGlass = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(`M ${cx - 54} ${cy - 92} Q ${cx - 54} ${cy + 10} ${cx} ${cy + 10} Q ${cx + 54} ${cy + 10} ${cx + 54} ${cy - 92} Z`, stroke(2.6, 0.8));
  s += path(`M ${cx - 50} ${cy - 46} Q ${cx} ${cy - 32} ${cx + 50} ${cy - 46}`, stroke(1.4, 0.34));
  s += line(cx - 54, cy - 92, cx + 54, cy - 92, stroke(1.6, 0.4));
  s += line(cx, cy + 10, cx, cy + 84, stroke(2.4, 0.72));
  s += line(cx - 40, cy + 84, cx + 40, cy + 84, stroke(2.6, 0.8));
  return s;
};

const motifCup = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(`M ${cx - 58} ${cy - 40} L ${cx - 50} ${cy + 36} Q ${cx - 46} ${cy + 58} ${cx} ${cy + 58} Q ${cx + 46} ${cy + 58} ${cx + 50} ${cy + 36} L ${cx + 58} ${cy - 40} Z`, stroke(2.6, 0.8));
  s += line(cx - 60, cy - 40, cx + 60, cy - 40, stroke(2, 0.52));
  s += ellipse(cx, cy - 40, 58, 11, stroke(1.4, 0.3));
  s += path(`M ${cx + 58} ${cy - 22} Q ${cx + 110} ${cy - 10} ${cx + 70} ${cy + 24}`, stroke(2.4, 0.72));
  s += ellipse(cx, cy + 76, 92, 13, stroke(2.4, 0.7));
  for (const dx of [-22, 0, 22]) s += path(`M ${cx + dx} ${cy - 66} Q ${cx + dx + 14} ${cy - 90} ${cx + dx} ${cy - 112}`, stroke(1.8, 0.4, C.warm));
  return s;
};

const motifSetting = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = circle(cx, cy, 86, stroke(2.6, 0.76));
  s += circle(cx, cy, 86, fill(C.gold, 0.04));
  s += circle(cx, cy, 58, stroke(1.6, 0.38));
  s += circle(cx, cy, 24, stroke(1.2, 0.24));
  s += line(cx - 124, cy - 46, cx - 124, cy + 54, stroke(2.2, 0.68));
  for (const dx of [-10, 0, 10]) s += line(cx - 124 + dx, cy - 46, cx - 124 + dx, cy - 14, stroke(1.6, 0.5));
  s += line(cx + 124, cy - 46, cx + 124, cy + 54, stroke(2.2, 0.68));
  s += path(`M ${cx + 124} ${cy - 46} Q ${cx + 138} ${cy - 24} ${cx + 124} ${cy - 2}`, stroke(1.8, 0.5));
  return s;
};

const motifArch = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = arch(cx - 92, cy - 118, 184, 236, stroke(2.6, 0.76));
  s += arch(cx - 68, cy - 94, 136, 212, stroke(1.6, 0.36));
  s += circle(cx, cy - 26, 40, stroke(2, 0.64, C.gold));
  s += circle(cx + 20, cy - 36, 38, `fill="${C.ground}"`);
  s += line(cx - 124, cy + 118, cx + 124, cy + 118, stroke(2.4, 0.72));
  s += line(cx - 100, cy + 132, cx + 100, cy + 132, stroke(1.3, 0.26));
  return s;
};

const motifCloche = (w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  let s = path(`M ${cx - 96} ${cy + 46} Q ${cx - 96} ${cy - 66} ${cx} ${cy - 66} Q ${cx + 96} ${cy - 66} ${cx + 96} ${cy + 46} Z`, stroke(2.6, 0.8));
  s += ellipse(cx, cy + 46, 118, 14, stroke(2.6, 0.8));
  s += circle(cx, cy - 80, 12, stroke(2.2, 0.7));
  s += path(`M ${cx - 76} ${cy + 6} Q ${cx} ${cy - 20} ${cx + 76} ${cy + 6}`, stroke(1.4, 0.28));
  for (const dx of [-34, 0, 34]) s += path(`M ${cx + dx} ${cy - 108} Q ${cx + dx + 16} ${cy - 132} ${cx + dx} ${cy - 156}`, stroke(1.8, 0.34, C.warm));
  return s;
};

/* ------------------------------------------------------------- registry */

const S = 1000;
const SH = 1250;
const G = 900;

const assets = [
  { name: "hero", w: 2000, h: 1250, draw: restaurantScene, seed: 5 },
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

  // jobs page banner — the dining room again, in landscape
  { name: "jobs-banner", w: 1920, h: 1080, draw: restaurantScene, seed: 17 },
];

/* ------------------------------------------------------------------- run */

await mkdir(OUT, { recursive: true });

let total = 0;
for (const a of assets) {
  clipSeq = 0;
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

console.log(`\n${assets.length} images, ${(total / 1024).toFixed(0)} kB total`);
