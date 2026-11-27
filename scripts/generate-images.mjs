/**
 * Generates the site's imagery, then rasterises it to WebP with sharp.
 *
 *   node scripts/generate-images.mjs
 *
 * Everything is drawn from scratch — no third-party or client assets.
 *
 * These are rendered as *atmospheric photographs* rather than line drawings:
 * warm light pools, backlit silhouettes, depth-of-field bokeh, rim-lit glass
 * and film grain, graded into the site's deep viridian + gold palette. The
 * aim is a dim, premium restaurant interior, not an icon.
 */

import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "images");

/* ----------------------------------------------------------------- palette */

const P = {
  night: "#05140f",
  deep: "#07201c",
  ground: "#0d2625",
  lift: "#1b4a44",
  amber: "#e0a868",
  hot: "#ffe6bd",
  gold: "#b58c67",
  rule: "#c9a581",
};

/* ------------------------------------------------- defs / id bookkeeping */

let DEFS = [];
let uid = 0;
const nid = (p) => `${p}${uid++}`;
const def = (s) => {
  DEFS.push(s);
};

/** Soft radial light pool. */
const glow = (cx, cy, r, color, o, falloff = 0.42) => {
  const id = nid("gl");
  def(
    `<radialGradient id="${id}"><stop offset="0%" stop-color="${color}" stop-opacity="${o}"/><stop offset="${falloff * 100}%" stop-color="${color}" stop-opacity="${(o * 0.3).toFixed(3)}"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></radialGradient>`,
  );
  return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#${id})"/>`;
};

/** Wrap content in a gaussian blur — the depth-of-field workhorse. */
const blur = (amount, content) => {
  const id = nid("bl");
  def(
    `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${amount}"/></filter>`,
  );
  return `<g filter="url(#${id})">${content}</g>`;
};

/** Vertical gradient fill covering the frame. */
const vgrad = (w, h, stops) => {
  const id = nid("vg");
  def(
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops
      .map(([off, c, o]) => `<stop offset="${off}" stop-color="${c}" stop-opacity="${o ?? 1}"/>`)
      .join("")}</linearGradient>`,
  );
  return `<rect width="${w}" height="${h}" fill="url(#${id})"/>`;
};

/** Deterministic RNG so every render is identical. */
const rng = (seed) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/** Out-of-focus highlight discs — the signature of a dim interior photo. */
const bokeh = (seed, x, y, w, h, n, rMin, rMax, o = 0.3) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const cx = x + r() * w;
    const cy = y + r() * h;
    const rad = rMin + r() * (rMax - rMin);
    const op = o * (0.35 + r() * 0.65);
    const id = nid("bk");
    def(
      `<radialGradient id="${id}"><stop offset="0%" stop-color="${P.hot}" stop-opacity="${(op * 0.8).toFixed(3)}"/><stop offset="62%" stop-color="${P.amber}" stop-opacity="${(op * 0.55).toFixed(3)}"/><stop offset="88%" stop-color="${P.amber}" stop-opacity="${(op * 0.9).toFixed(3)}"/><stop offset="100%" stop-color="${P.amber}" stop-opacity="0"/></radialGradient>`,
    );
    s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="url(#${id})"/>`;
  }
  return s;
};

const solid = (c, o = 1) => `fill="${c}" fill-opacity="${o}"`;
const edge = (c, w, o) =>
  `fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const rect = (x, y, w, h, a) =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" ${a}/>`;
const circ = (cx, cy, r, a) =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" ${a}/>`;
const ell = (cx, cy, rx, ry, a) =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" ${a}/>`;
const ln = (x1, y1, x2, y2, a) =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ${a}/>`;
const pth = (d, a) => `<path d="${d}" ${a}/>`;

/** Filled arch (niche), `y` is the top of the arch. */
const archFill = (x, y, w, h, a) => {
  const r = w / 2;
  return pth(
    `M ${x} ${y + h} L ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w} ${y + h} Z`,
    a,
  );
};

/* --------------------------------------------------------- lit furniture */

/**
 * Glass and china are lit from the side, not outlined. Each gets a solid
 * body, a faint full edge, and a bright rim on the lit side only — that
 * asymmetry is what stops them reading as wireframe.
 */

/** Dark-to-light body fill, so a form has volume rather than a flat tone. */
const bodyFill = (x1, x2, dark, lit) => {
  const id = nid("bf");
  def(
    `<linearGradient id="${id}" x1="${x1}" y1="0" x2="${x2}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${P.night}" stop-opacity="${dark}"/><stop offset="62%" stop-color="${P.night}" stop-opacity="${dark * 0.82}"/><stop offset="100%" stop-color="${P.amber}" stop-opacity="${lit}"/></linearGradient>`,
  );
  return `fill="url(#${id})"`;
};

/** Backlit bottle: solid body, rim down the lit side, label and shoulder glint. */
const litBottle = (x, by, w, h, o = 1) => {
  const nw = w * 0.32;
  const d = `M ${x - w / 2} ${by} L ${x - w / 2} ${by - h * 0.56} Q ${x - w / 2} ${by - h * 0.71} ${x - nw / 2} ${by - h * 0.79} L ${x - nw / 2} ${by - h} L ${x + nw / 2} ${by - h} L ${x + nw / 2} ${by - h * 0.79} Q ${x + w / 2} ${by - h * 0.71} ${x + w / 2} ${by - h * 0.56} L ${x + w / 2} ${by} Z`;
  return (
    pth(d, bodyFill(x - w / 2, x + w / 2, 0.92 * o, 0.3 * o)) +
    pth(d, edge(P.amber, Math.max(1, w * 0.045), 0.26 * o)) +
    // rim light down the right edge only
    pth(
      `M ${x + nw / 2} ${by - h * 0.95} L ${x + nw / 2} ${by - h * 0.79} Q ${x + w / 2} ${by - h * 0.71} ${x + w / 2} ${by - h * 0.56} L ${x + w / 2} ${by - h * 0.06}`,
      edge(P.hot, Math.max(1.2, w * 0.055), 0.6 * o),
    ) +
    // label
    rect(x - w * 0.34, by - h * 0.46, w * 0.68, h * 0.22, solid(P.amber, 0.14 * o)) +
    rect(x - w * 0.34, by - h * 0.46, w * 0.68, h * 0.22, edge(P.amber, w * 0.035, 0.3 * o)) +
    ell(x, by, w * 0.56, w * 0.11, solid(P.night, 0.55 * o))
  );
};

/** Rim-lit wine glass: body, wine, one bright edge, one specular streak. */
const litGlass = (x, by, s, o = 1) => {
  const bw = s * 0.27;
  const bh = s * 0.44;
  const stem = s * 0.36;
  const bowl = `M ${x - bw} ${by - stem - bh} Q ${x - bw} ${by - stem} ${x} ${by - stem} Q ${x + bw} ${by - stem} ${x + bw} ${by - stem - bh} Z`;
  return (
    // pool of light the glass sits in
    glow(x, by - stem - bh * 0.4, s * 0.72, P.amber, 0.16 * o) +
    pth(bowl, bodyFill(x - bw, x + bw, 0.66 * o, 0.26 * o)) +
    pth(bowl, edge(P.amber, s * 0.018, 0.26 * o)) +
    // wine, brighter where the light passes through it
    pth(
      `M ${x - bw * 0.9} ${by - stem - bh * 0.36} Q ${x - bw * 0.9} ${by - stem} ${x} ${by - stem} Q ${x + bw * 0.9} ${by - stem} ${x + bw * 0.9} ${by - stem - bh * 0.36} Z`,
      bodyFill(x - bw, x + bw, 0.3 * o, 0.52 * o),
    ) +
    ln(x - bw * 0.9, by - stem - bh * 0.36, x + bw * 0.9, by - stem - bh * 0.36, edge(P.hot, s * 0.016, 0.4 * o)) +
    // rim light on the right edge of the bowl
    pth(`M ${x + bw} ${by - stem - bh} Q ${x + bw} ${by - stem} ${x} ${by - stem}`, edge(P.hot, s * 0.022, 0.62 * o)) +
    // specular streak on the left
    pth(
      `M ${x - bw * 0.58} ${by - stem - bh * 0.78} Q ${x - bw * 0.68} ${by - stem - bh * 0.26} ${x - bw * 0.34} ${by - stem - bh * 0.06}`,
      edge(P.hot, s * 0.02, 0.34 * o),
    ) +
    ln(x, by - stem, x, by, edge(P.amber, s * 0.02, 0.4 * o)) +
    ln(x + s * 0.008, by - stem, x + s * 0.008, by, edge(P.hot, s * 0.008, 0.45 * o)) +
    ell(x, by, s * 0.23, s * 0.045, solid(P.night, 0.6 * o)) +
    pth(`M ${x - s * 0.2} ${by + s * 0.02} Q ${x} ${by + s * 0.06} ${x + s * 0.2} ${by + s * 0.02}`, edge(P.hot, s * 0.016, 0.4 * o))
  );
};

/** Candle with flame, hot core and a wide pool of light. */
const litCandle = (x, by, h, s = 1) =>
  glow(x, by - h - 14 * s, 150 * s, P.amber, 0.4) +
  rect(x - 7 * s, by - h, 14 * s, h, solid(P.night, 0.6)) +
  rect(x - 7 * s, by - h, 14 * s, h, edge(P.amber, 2 * s, 0.42)) +
  pth(
    `M ${x} ${by - h - 4 * s} Q ${x + 9 * s} ${by - h - 20 * s} ${x} ${by - h - 40 * s} Q ${x - 9 * s} ${by - h - 20 * s} ${x} ${by - h - 4 * s} Z`,
    solid(P.hot, 0.92),
  ) +
  glow(x, by - h - 22 * s, 36 * s, P.hot, 0.85, 0.3);

/** Pendant lamp: dark shade, hot bulb, light cone and pool. */
const litPendant = (x, top, y, r) => {
  const cone = nid("cn");
  def(
    `<linearGradient id="${cone}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${P.amber}" stop-opacity="0.3"/><stop offset="100%" stop-color="${P.amber}" stop-opacity="0"/></linearGradient>`,
  );
  return (
    glow(x, y + r * 0.5, r * 4.6, P.amber, 0.26) +
    blur(
      r * 0.26,
      pth(
        `M ${x - r * 0.92} ${y + r * 0.42} L ${x + r * 0.92} ${y + r * 0.42} L ${x + r * 3.1} ${y + r * 8} L ${x - r * 3.1} ${y + r * 8} Z`,
        `fill="url(#${cone})"`,
      ),
    ) +
    ln(x, top, x, y - r * 0.5, edge(P.rule, 2, 0.35)) +
    pth(
      `M ${x - r} ${y + r * 0.42} Q ${x} ${y - r * 0.66} ${x + r} ${y + r * 0.42} Z`,
      solid(P.night, 0.88),
    ) +
    pth(`M ${x - r} ${y + r * 0.42} Q ${x} ${y - r * 0.66} ${x + r} ${y + r * 0.42} Z`, edge(P.amber, 2.2, 0.55)) +
    ell(x, y + r * 0.42, r * 0.92, r * 0.17, solid(P.hot, 0.5)) +
    glow(x, y + r * 0.56, r * 0.9, P.hot, 0.8, 0.26)
  );
};

/** Plate in perspective: solid china with a bright crescent on the near rim. */
const litPlate = (x, by, s, o = 1) =>
  glow(x, by, s * 1.5, P.amber, 0.14 * o) +
  ell(x, by, s, s * 0.3, bodyFill(x - s, x + s, 0.82 * o, 0.34 * o)) +
  ell(x, by, s, s * 0.3, edge(P.amber, s * 0.03, 0.26 * o)) +
  // lit crescent along the near edge
  pth(`M ${x - s * 0.94} ${by + s * 0.1} Q ${x} ${by + s * 0.34} ${x + s * 0.94} ${by + s * 0.1}`, edge(P.hot, s * 0.05, 0.5 * o)) +
  // well of the plate
  ell(x, by - s * 0.03, s * 0.6, s * 0.17, solid(P.night, 0.4 * o)) +
  ell(x, by - s * 0.03, s * 0.6, s * 0.17, edge(P.amber, s * 0.022, 0.3 * o)) +
  pth(`M ${x - s * 0.5} ${by + s * 0.04} Q ${x} ${by + s * 0.17} ${x + s * 0.5} ${by + s * 0.04}`, edge(P.hot, s * 0.026, 0.26 * o));

/** Shelf of backlit bottles inside a niche. */
const litShelf = (x, y, w, n, seed) => {
  const r = rng(seed);
  let s = rect(x, y - 3, w, 4, solid(P.amber, 0.22));
  s += glow(x + w / 2, y - 10, w * 0.7, P.amber, 0.18);
  for (let i = 0; i < n; i++) {
    const h = 44 + r() * 26;
    s += litBottle(x + (w / n) * (i + 0.5), y - 3, 15, h, 0.85);
  }
  return s;
};

/* ----------------------------------------------------------------- frame */

/** Vignette + grain + hairline, applied to every image. */
const finish = (w, h, seed) => {
  const vid = nid("vn");
  def(
    `<radialGradient id="${vid}" cx="50%" cy="46%" r="76%"><stop offset="0%" stop-color="${P.night}" stop-opacity="0"/><stop offset="62%" stop-color="${P.night}" stop-opacity="0.14"/><stop offset="100%" stop-color="${P.night}" stop-opacity="0.82"/></radialGradient>`,
  );
  const gid = nid("gr");
  def(
    `<filter id="${gid}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="${seed}"/><feColorMatrix type="saturate" values="0"/></filter>`,
  );
  return (
    `<rect width="${w}" height="${h}" fill="url(#${vid})"/>` +
    `<rect width="${w}" height="${h}" filter="url(#${gid})" opacity="0.07"/>`
  );
};

/**
 * Assemble. Scenes are authored at full coordinates but rasterised from a
 * smaller SVG and upscaled — everything here is soft, so the detail loss is
 * invisible and the blur filters render several times faster.
 */
const doc = (w, h, body, seed) => `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * 0.62)}" height="${Math.round(h * 0.62)}" viewBox="0 0 ${w} ${h}">
<defs>${DEFS.join("")}</defs>
${body}
</svg>`;

/* ------------------------------------------------------------------ scenes */

/** Shared dim interior: back wall of lit niches, pendants, counter. */
const interior = (w, h, opts = {}) => {
  const { niches = 5, floor = h * 0.66, pendants = 4, seed = 1 } = opts;
  let s = vgrad(w, h, [
    [0, P.night, 1],
    [0.3, P.deep, 1],
    [0.56, P.ground, 1],
    [1, P.night, 1],
  ]);

  // ambient warmth across the room
  s += glow(w * 0.5, h * 0.4, w * 0.62, P.amber, 0.14);
  s += glow(w * 0.18, h * 0.5, w * 0.3, P.lift, 0.3);
  s += glow(w * 0.84, h * 0.46, w * 0.3, P.lift, 0.26);

  // back wall niches, softly out of focus
  const gap = w * 0.012;
  const aw = (w * 0.94 - gap * (niches - 1)) / niches;
  const x0 = w * 0.03;
  let wall = "";
  for (let i = 0; i < niches; i++) {
    const ax = x0 + i * (aw + gap);
    wall += archFill(ax, h * 0.1, aw, floor - h * 0.1, solid(P.deep, 0.75));
    wall += archFill(ax, h * 0.1, aw, floor - h * 0.1, edge(P.rule, 2.5, 0.22));
    wall += archFill(ax + aw * 0.07, h * 0.115, aw * 0.86, floor - h * 0.115, edge(P.rule, 1.4, 0.12));
  }
  s += blur(5, wall);

  // bottles backlit in the outer niches
  let shelves = "";
  for (const i of [0, niches - 1]) {
    const ax = x0 + i * (aw + gap);
    for (let r = 0; r < 3; r++) {
      shelves += litShelf(ax + aw * 0.13, floor - 54 - r * 92, aw * 0.74, 5, seed * 31 + i * 7 + r);
    }
  }
  s += blur(3.2, shelves);

  // pendants
  for (let i = 0; i < pendants; i++) {
    s += litPendant(w * (0.5 / pendants + i / pendants), h * 0.02, h * 0.21, Math.min(w, h) * 0.055);
  }

  // counter catching light along its edge
  s += rect(0, floor, w, h * 0.1, solid(P.night, 0.5));
  s += ln(0, floor, w, floor, edge(P.amber, 3, 0.4));
  s += ln(0, floor + 6, w, floor + 6, edge(P.hot, 1.4, 0.14));

  // mid-depth bokeh
  s += blur(16, bokeh(seed * 13, 0, h * 0.14, w, h * 0.42, 22, 10, 30, 0.34));
  return s;
};

/** Hero: a dressed table in the foreground of a dim dining room. */
const heroScene = (w, h) => {
  const floor = h * 0.64;
  let s = interior(w, h, { niches: 5, floor, pendants: 4, seed: 5 });

  // --- foreground table -------------------------------------------------
  const ty = h * 0.8;
  s += vgrad(w, h, [
    [0, P.night, 0],
    [0.62, P.night, 0],
    [0.78, P.night, 0.55],
    [1, P.night, 0.9],
  ]);
  s += rect(0, ty, w, h - ty, solid(P.night, 0.72));
  s += ln(0, ty, w, ty, edge(P.amber, 3.4, 0.52));
  s += ln(0, ty + 9, w, ty + 9, edge(P.hot, 1.6, 0.16));

  // settings — sharp, the plane of focus
  for (const cx of [w * 0.14, w * 0.37, w * 0.63, w * 0.86]) {
    s += litPlate(cx, ty - 14, w * 0.045);
    s += litGlass(cx - w * 0.042, ty - 20, h * 0.12);
    s += litGlass(cx - w * 0.062, ty - 20, h * 0.1, 0.8);
  }
  s += litBottle(w * 0.5, ty - 16, w * 0.026, h * 0.17);
  s += litCandle(w * 0.43, ty - 18, h * 0.08, 1.05);
  s += litCandle(w * 0.57, ty - 18, h * 0.08, 1.05);

  // foreground haze + near bokeh thrown well out of focus
  s += blur(34, bokeh(777, 0, h * 0.5, w, h * 0.5, 12, 26, 64, 0.26));
  s += finish(w, h, 5);
  return s;
};

/** Banquet hall: long candlelit table receding from the viewer. */
const banquetScene = (w, h) => {
  const floor = h * 0.6;
  let s = interior(w, h, { niches: 6, floor, pendants: 3, seed: 9 });

  const ty = h * 0.68;
  const tb = h;
  const tid = nid("tb");
  def(
    `<linearGradient id="${tid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${P.lift}" stop-opacity="0.4"/><stop offset="100%" stop-color="${P.night}" stop-opacity="0.95"/></linearGradient>`,
  );
  s += pth(`M ${w * 0.1} ${ty} L ${w * 0.9} ${ty} L ${w * 1.08} ${tb} L ${-w * 0.08} ${tb} Z`, `fill="url(#${tid})"`);
  s += ln(w * 0.1, ty, w * 0.9, ty, edge(P.amber, 3, 0.46));

  // candles marching down the table, smaller and dimmer with distance
  const runs = [
    { x: 0.5, y: 0.0, k: 0.62 },
    { x: 0.38, y: 0.3, k: 0.8 },
    { x: 0.62, y: 0.3, k: 0.8 },
    { x: 0.24, y: 0.66, k: 1.05 },
    { x: 0.76, y: 0.66, k: 1.05 },
  ];
  for (const r of runs) {
    const cy = ty + (tb - ty) * r.y + 26;
    s += litCandle(w * r.x, cy, h * 0.055 * r.k, r.k);
  }
  for (const [gx, gy, k] of [
    [0.44, 0.18, 0.72],
    [0.56, 0.18, 0.72],
    [0.3, 0.52, 0.95],
    [0.7, 0.52, 0.95],
  ]) {
    s += litGlass(w * gx, ty + (tb - ty) * gy + 24, h * 0.1 * k);
  }
  s += litPlate(w * 0.5, ty + (tb - ty) * 0.46, w * 0.04);

  s += blur(30, bokeh(888, 0, h * 0.55, w, h * 0.45, 10, 24, 58, 0.24));
  s += finish(w, h, 9);
  return s;
};

/** Portrait: tall arched window, warm light raking across a still life. */
const windowScene = (w, h) => {
  const sill = h * 0.74;
  let s = vgrad(w, h, [
    [0, P.night, 1],
    [0.34, P.deep, 1],
    [0.62, P.ground, 1],
    [1, P.night, 1],
  ]);

  const aw = w * 0.62;
  const x = (w - aw) / 2;

  // light spilling through the glass
  s += glow(w * 0.5, h * 0.34, w * 0.62, P.amber, 0.3);
  const pane = nid("pn");
  def(
    `<linearGradient id="${pane}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${P.hot}" stop-opacity="0.26"/><stop offset="60%" stop-color="${P.amber}" stop-opacity="0.12"/><stop offset="100%" stop-color="${P.amber}" stop-opacity="0.02"/></linearGradient>`,
  );
  s += archFill(x, h * 0.08, aw, sill - h * 0.08, `fill="url(#${pane})"`);
  s += archFill(x, h * 0.08, aw, sill - h * 0.08, edge(P.rule, 3, 0.42));
  s += ln(w / 2, h * 0.08, w / 2, sill, edge(P.rule, 2, 0.26));
  for (let i = 1; i <= 4; i++) {
    s += ln(x, h * 0.3 + i * h * 0.11, x + aw, h * 0.3 + i * h * 0.11, edge(P.rule, 1.8, 0.2));
  }

  // drapes, out of focus at the edges
  let drape = "";
  for (const dir of [-1, 1]) {
    const dx = w / 2 + dir * (aw / 2 + 30);
    drape += pth(
      `M ${dx - dir * 30} ${0} Q ${dx + dir * 86} ${h * 0.4} ${dx - dir * 26} ${h * 0.92} L ${dx + dir * 150} ${h * 0.92} L ${dx + dir * 150} 0 Z`,
      solid(P.night, 0.82),
    );
    drape += pth(`M ${dx - dir * 30} ${0} Q ${dx + dir * 86} ${h * 0.4} ${dx - dir * 26} ${h * 0.92}`, edge(P.amber, 3, 0.26));
  }
  s += blur(9, drape);

  // sill and still life
  s += rect(0, sill, w, h - sill, solid(P.night, 0.66));
  s += ln(x - 60, sill, x + aw + 60, sill, edge(P.amber, 3.4, 0.5));
  s += litBottle(w * 0.5, sill - 8, w * 0.07, h * 0.17);
  s += litGlass(w * 0.3, sill - 8, h * 0.13);
  s += litGlass(w * 0.7, sill - 8, h * 0.13);
  s += litCandle(w * 0.38, sill - 8, h * 0.06);

  s += blur(26, bokeh(999, 0, h * 0.6, w, h * 0.4, 8, 20, 48, 0.22));
  s += finish(w, h, 13);
  return s;
};

/** Careers banner: the chef's pass, lit from above. */
const passScene = (w, h) => {
  const floor = h * 0.62;
  let s = interior(w, h, { niches: 4, floor, pendants: 5, seed: 17 });

  // heat lamps over the pass
  for (let i = 0; i < 6; i++) {
    const x = w * (0.1 + i * 0.16);
    s += glow(x, floor - 26, w * 0.05, P.amber, 0.42);
    s += rect(x - w * 0.028, floor - 50, w * 0.056, 7, solid(P.hot, 0.34));
  }

  // the pass itself
  const ty = h * 0.74;
  s += rect(0, ty, w, h - ty, solid(P.night, 0.74));
  s += ln(0, ty, w, ty, edge(P.amber, 3.6, 0.56));
  s += ln(0, ty + 10, w, ty + 10, edge(P.hot, 1.6, 0.18));

  // plated dishes waiting under the lamps
  for (let i = 0; i < 5; i++) {
    const x = w * (0.12 + i * 0.19);
    s += litPlate(x, ty - 16, w * 0.042);
    s += glow(x, ty - 20, w * 0.06, P.amber, 0.26);
  }
  s += litGlass(w * 0.06, ty - 22, h * 0.11, 0.9);
  s += litGlass(w * 0.95, ty - 22, h * 0.11, 0.9);

  s += blur(32, bokeh(1234, 0, h * 0.52, w, h * 0.48, 11, 24, 56, 0.24));
  s += finish(w, h, 17);
  return s;
};

/* ------------------------------------------------- service / motif plates */

/**
 * Service image: the same dim room, shallower, with a lit subject on a
 * counter in the foreground. `subject` draws at (w/2, baseline).
 */
const plate = (w, h, subject, seed) => {
  const floor = h * 0.6;
  let s = interior(w, h, { niches: 3, floor, pendants: 2, seed });

  const ty = h * 0.78;
  s += rect(0, ty, w, h - ty, solid(P.night, 0.74));
  s += ln(0, ty, w, ty, edge(P.amber, 3.2, 0.5));
  s += ln(0, ty + 9, w, ty + 9, edge(P.hot, 1.5, 0.16));
  s += glow(w / 2, ty - h * 0.1, w * 0.42, P.amber, 0.22);

  s += subject(w, ty - 12);

  s += blur(28, bokeh(seed * 7 + 3, 0, h * 0.52, w, h * 0.48, 9, 22, 52, 0.24));
  s += finish(w, h, seed);
  return s;
};

/** Concierge bell and key. */
const subjBell = (w, by) => {
  const cx = w / 2;
  const r = w * 0.17;
  return (
    glow(cx, by - r * 0.6, r * 2.6, P.amber, 0.26) +
    pth(`M ${cx - r} ${by} Q ${cx - r} ${by - r * 1.15} ${cx} ${by - r * 1.15} Q ${cx + r} ${by - r * 1.15} ${cx + r} ${by} Z`, solid(P.night, 0.8)) +
    pth(`M ${cx - r} ${by} Q ${cx - r} ${by - r * 1.15} ${cx} ${by - r * 1.15} Q ${cx + r} ${by - r * 1.15} ${cx + r} ${by} Z`, edge(P.amber, w * 0.009, 0.66)) +
    pth(`M ${cx - r * 0.66} ${by - r * 0.52} Q ${cx - r * 0.3} ${by - r * 0.96} ${cx + r * 0.1} ${by - r * 0.86}`, edge(P.hot, w * 0.008, 0.4)) +
    ell(cx, by, r * 1.22, r * 0.14, solid(P.night, 0.7)) +
    ell(cx, by, r * 1.22, r * 0.14, edge(P.amber, w * 0.008, 0.6)) +
    circ(cx, by - r * 1.3, w * 0.022, solid(P.hot, 0.6))
  );
};

/** Ledger and a reading lamp. */
const subjLedger = (w, by) => {
  const cx = w / 2;
  const bw = w * 0.42;
  return (
    glow(cx + bw * 0.5, by - w * 0.3, w * 0.4, P.amber, 0.34) +
    pth(`M ${cx - bw / 2} ${by} L ${cx - bw / 2} ${by - w * 0.26} L ${cx + bw / 2} ${by - w * 0.3} L ${cx + bw / 2} ${by - w * 0.02} Z`, solid(P.night, 0.74)) +
    pth(`M ${cx - bw / 2} ${by} L ${cx - bw / 2} ${by - w * 0.26} L ${cx + bw / 2} ${by - w * 0.3} L ${cx + bw / 2} ${by - w * 0.02} Z`, edge(P.amber, w * 0.008, 0.6)) +
    Array.from({ length: 5 }, (_, i) =>
      ln(cx - bw * 0.38, by - w * 0.21 + i * w * 0.042, cx + bw * 0.34, by - w * 0.235 + i * w * 0.042, edge(P.hot, w * 0.004, 0.26)),
    ).join("") +
    // lamp
    ln(cx + bw * 0.62, by, cx + bw * 0.62, by - w * 0.36, edge(P.rule, w * 0.008, 0.4)) +
    pth(`M ${cx + bw * 0.44} ${by - w * 0.3} Q ${cx + bw * 0.62} ${by - w * 0.44} ${cx + bw * 0.8} ${by - w * 0.3} Z`, solid(P.night, 0.86)) +
    pth(`M ${cx + bw * 0.44} ${by - w * 0.3} Q ${cx + bw * 0.62} ${by - w * 0.44} ${cx + bw * 0.8} ${by - w * 0.3} Z`, edge(P.amber, w * 0.008, 0.62)) +
    glow(cx + bw * 0.62, by - w * 0.28, w * 0.2, P.hot, 0.5)
  );
};

/** Chef's toque beside a knife roll. */
const subjToque = (w, by) => {
  const cx = w / 2;
  const r = w * 0.16;
  return (
    glow(cx, by - r * 1.4, r * 2.8, P.amber, 0.28) +
    pth(
      `M ${cx - r * 0.78} ${by} L ${cx - r * 0.78} ${by - r * 0.72} Q ${cx - r * 1.24} ${by - r * 0.96} ${cx - r * 0.88} ${by - r * 1.48} Q ${cx - r * 0.78} ${by - r * 2.06} ${cx - r * 0.26} ${by - r * 1.9} Q ${cx} ${by - r * 2.34} ${cx + r * 0.26} ${by - r * 1.9} Q ${cx + r * 0.78} ${by - r * 2.06} ${cx + r * 0.88} ${by - r * 1.48} Q ${cx + r * 1.24} ${by - r * 0.96} ${cx + r * 0.78} ${by - r * 0.72} L ${cx + r * 0.78} ${by} Z`,
      solid(P.night, 0.78),
    ) +
    pth(
      `M ${cx - r * 0.78} ${by} L ${cx - r * 0.78} ${by - r * 0.72} Q ${cx - r * 1.24} ${by - r * 0.96} ${cx - r * 0.88} ${by - r * 1.48} Q ${cx - r * 0.78} ${by - r * 2.06} ${cx - r * 0.26} ${by - r * 1.9} Q ${cx} ${by - r * 2.34} ${cx + r * 0.26} ${by - r * 1.9} Q ${cx + r * 0.78} ${by - r * 2.06} ${cx + r * 0.88} ${by - r * 1.48} Q ${cx + r * 1.24} ${by - r * 0.96} ${cx + r * 0.78} ${by - r * 0.72} L ${cx + r * 0.78} ${by} Z`,
      edge(P.amber, w * 0.009, 0.62),
    ) +
    ln(cx - r * 0.78, by - r * 0.72, cx + r * 0.78, by - r * 0.72, edge(P.hot, w * 0.006, 0.3)) +
    ell(cx, by, r * 1.1, r * 0.13, edge(P.amber, w * 0.008, 0.5))
  );
};

/** Building under construction against a lit sky. */
const subjBuild = (w, by) => {
  const cx = w / 2;
  const bx = cx - w * 0.3;
  let s = glow(cx, by - w * 0.3, w * 0.5, P.amber, 0.26);
  s += rect(bx, by - w * 0.34, w * 0.26, w * 0.34, solid(P.night, 0.84));
  s += rect(bx, by - w * 0.34, w * 0.26, w * 0.34, edge(P.amber, w * 0.008, 0.58));
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 3; c++)
      s += rect(bx + w * 0.026 + c * w * 0.075, by - w * 0.3 + r * w * 0.078, w * 0.05, w * 0.05, solid(P.hot, 0.14 + ((r + c) % 3) * 0.1));
  // crane
  s += ln(cx + w * 0.16, by, cx + w * 0.16, by - w * 0.52, edge(P.amber, w * 0.009, 0.5));
  s += ln(cx - w * 0.02, by - w * 0.52, cx + w * 0.32, by - w * 0.52, edge(P.amber, w * 0.009, 0.5));
  s += ln(cx + w * 0.04, by - w * 0.52, cx + w * 0.04, by - w * 0.4, edge(P.rule, w * 0.005, 0.4));
  s += rect(cx + w * 0.015, by - w * 0.4, w * 0.05, w * 0.04, edge(P.amber, w * 0.006, 0.46));
  s += circ(cx + w * 0.32, by - w * 0.52, w * 0.012, solid(P.hot, 0.7));
  return s;
};

/** Rising bars lit from behind. */
const subjChart = (w, by) => {
  const cx = w / 2;
  let s = glow(cx, by - w * 0.26, w * 0.46, P.amber, 0.3);
  const hs = [0.14, 0.22, 0.31, 0.42];
  hs.forEach((bh, i) => {
    const x = cx - w * 0.28 + i * w * 0.16;
    s += rect(x, by - w * bh, w * 0.1, w * bh, solid(P.night, 0.7));
    s += rect(x, by - w * bh, w * 0.1, w * bh, edge(P.amber, w * 0.008, 0.6));
    s += rect(x, by - w * bh, w * 0.1, w * 0.012, solid(P.hot, 0.5));
  });
  s += pth(
    `M ${cx - w * 0.26} ${by - w * 0.17} L ${cx - w * 0.1} ${by - w * 0.25} L ${cx + w * 0.06} ${by - w * 0.34} L ${cx + w * 0.24} ${by - w * 0.47}`,
    edge(P.hot, w * 0.012, 0.75),
  );
  s += circ(cx + w * 0.24, by - w * 0.47, w * 0.016, solid(P.hot, 0.85));
  s += glow(cx + w * 0.24, by - w * 0.47, w * 0.1, P.hot, 0.6);
  return s;
};

/** Glowing signage panel. */
const subjSign = (w, by) => {
  const cx = w / 2;
  const bw = w * 0.5;
  const bh = w * 0.3;
  let s = glow(cx, by - bh * 0.6, w * 0.56, P.amber, 0.36);
  s += rect(cx - bw / 2, by - bh - w * 0.06, bw, bh, solid(P.night, 0.7));
  s += rect(cx - bw / 2, by - bh - w * 0.06, bw, bh, edge(P.amber, w * 0.009, 0.66));
  s += rect(cx - bw / 2 + w * 0.03, by - bh - w * 0.03, bw - w * 0.06, bh - w * 0.06, solid(P.amber, 0.12));
  for (let i = 0; i < 3; i++)
    s += ln(cx - bw * 0.3, by - bh + w * 0.04 + i * w * 0.06, cx + bw * (i === 2 ? 0.02 : 0.3), by - bh + w * 0.04 + i * w * 0.06, edge(P.hot, w * 0.008, 0.4 - i * 0.08));
  s += ln(cx, by - w * 0.06, cx, by, edge(P.rule, w * 0.01, 0.45));
  s += ell(cx, by, w * 0.1, w * 0.016, edge(P.amber, w * 0.008, 0.5));
  return s;
};

/** A row of lit storefronts. */
const subjRow = (w, by) => {
  let s = glow(w / 2, by - w * 0.22, w * 0.56, P.amber, 0.26);
  const hs = [0.3, 0.4, 0.26];
  hs.forEach((bh, i) => {
    const bx = w * (0.14 + i * 0.26);
    const bw = w * 0.2;
    s += pth(`M ${bx} ${by} L ${bx} ${by - w * bh * 0.7} L ${bx + bw / 2} ${by - w * bh} L ${bx + bw} ${by - w * bh * 0.7} L ${bx + bw} ${by} Z`, solid(P.night, 0.82));
    s += pth(`M ${bx} ${by} L ${bx} ${by - w * bh * 0.7} L ${bx + bw / 2} ${by - w * bh} L ${bx + bw} ${by - w * bh * 0.7} L ${bx + bw} ${by} Z`, edge(P.amber, w * 0.008, 0.56));
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 2; c++)
        s += rect(bx + bw * 0.18 + c * bw * 0.38, by - w * bh * 0.56 + r * w * 0.09, bw * 0.24, w * 0.06, solid(P.hot, 0.16 + ((r + c + i) % 3) * 0.12));
  });
  return s;
};

/** Five stars glowing over a plaque. */
const subjStars = (w, by) => {
  const cx = w / 2;
  const sr = w * 0.052;
  const starPath = (x, y, r) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.42;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(x + Math.cos(a) * rad).toFixed(1)} ${(y + Math.sin(a) * rad).toFixed(1)}`);
    }
    return `M ${pts.join(" L ")} Z`;
  };
  let s = glow(cx, by - w * 0.42, w * 0.5, P.amber, 0.34);
  for (let i = 0; i < 5; i++) {
    const x = cx - w * 0.22 + i * w * 0.11;
    s += pth(starPath(x, by - w * 0.42, sr), solid(P.hot, 0.5));
    s += pth(starPath(x, by - w * 0.42, sr), edge(P.hot, w * 0.006, 0.8));
    s += glow(x, by - w * 0.42, sr * 2.1, P.hot, 0.34);
  }
  s += rect(cx - w * 0.26, by - w * 0.26, w * 0.52, w * 0.19, solid(P.night, 0.76));
  s += rect(cx - w * 0.26, by - w * 0.26, w * 0.52, w * 0.19, edge(P.amber, w * 0.009, 0.62));
  s += ln(cx - w * 0.16, by - w * 0.17, cx + w * 0.16, by - w * 0.17, edge(P.hot, w * 0.007, 0.36));
  s += ln(cx - w * 0.1, by - w * 0.12, cx + w * 0.1, by - w * 0.12, edge(P.hot, w * 0.006, 0.26));
  s += ell(cx, by, w * 0.2, w * 0.02, edge(P.amber, w * 0.007, 0.4));
  return s;
};

/** Marquee with a string of lights. */
const subjMarquee = (w, by) => {
  const cx = w / 2;
  let s = glow(cx, by - w * 0.26, w * 0.56, P.amber, 0.3);
  s += pth(`M ${cx - w * 0.3} ${by} L ${cx - w * 0.3} ${by - w * 0.16} Q ${cx} ${by - w * 0.46} ${cx + w * 0.3} ${by - w * 0.16} L ${cx + w * 0.3} ${by} Z`, solid(P.night, 0.8));
  s += pth(`M ${cx - w * 0.3} ${by} L ${cx - w * 0.3} ${by - w * 0.16} Q ${cx} ${by - w * 0.46} ${cx + w * 0.3} ${by - w * 0.16} L ${cx + w * 0.3} ${by} Z`, edge(P.amber, w * 0.009, 0.6));
  s += pth(`M ${cx - w * 0.3} ${by - w * 0.16} Q ${cx} ${by - w * 0.46} ${cx + w * 0.3} ${by - w * 0.16}`, edge(P.hot, w * 0.006, 0.3));
  // festoon lights
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const x = cx - w * 0.36 + t * w * 0.72;
    const y = by - w * 0.4 + Math.sin(t * Math.PI) * -w * 0.05 + w * 0.05;
    s += circ(x, y, w * 0.011, solid(P.hot, 0.8));
    s += glow(x, y, w * 0.05, P.hot, 0.45);
  }
  s += ell(cx, by, w * 0.34, w * 0.022, edge(P.amber, w * 0.008, 0.42));
  return s;
};

/* ------------------------------------------------------- gallery squares */

/** Square still life: tight crop, strong single light. */
const tileScene = (w, h, subject, seed) => {
  let s = vgrad(w, h, [
    [0, P.deep, 1],
    [0.45, P.ground, 1],
    [1, P.night, 1],
  ]);
  s += glow(w * 0.5, h * 0.38, w * 0.6, P.amber, 0.26);
  s += glow(w * 0.26, h * 0.26, w * 0.3, P.lift, 0.34);
  s += blur(18, bokeh(seed * 3, 0, 0, w, h * 0.6, 9, 14, 38, 0.3));

  const by = h * 0.78;
  s += rect(0, by, w, h - by, solid(P.night, 0.7));
  s += ln(0, by, w, by, edge(P.amber, 3, 0.48));
  s += subject(w, by);

  s += blur(24, bokeh(seed * 5 + 1, 0, h * 0.6, w, h * 0.4, 5, 20, 44, 0.22));
  s += finish(w, h, seed);
  return s;
};

const subjWine = (w, by) => litGlass(w / 2, by - 6, w * 0.52) + glow(w / 2, by - w * 0.26, w * 0.34, P.amber, 0.2);
const subjCup = (w, by) => {
  const cx = w / 2;
  const r = w * 0.15;
  return (
    glow(cx, by - r * 1.1, r * 2.6, P.amber, 0.26) +
    pth(`M ${cx - r} ${by - r * 1.3} L ${cx - r * 0.86} ${by - r * 0.16} Q ${cx - r * 0.8} ${by} ${cx} ${by} Q ${cx + r * 0.8} ${by} ${cx + r * 0.86} ${by - r * 0.16} L ${cx + r} ${by - r * 1.3} Z`, solid(P.night, 0.74)) +
    pth(`M ${cx - r} ${by - r * 1.3} L ${cx - r * 0.86} ${by - r * 0.16} Q ${cx - r * 0.8} ${by} ${cx} ${by} Q ${cx + r * 0.8} ${by} ${cx + r * 0.86} ${by - r * 0.16} L ${cx + r} ${by - r * 1.3} Z`, edge(P.amber, w * 0.009, 0.64)) +
    ell(cx, by - r * 1.3, r, r * 0.2, solid(P.amber, 0.3)) +
    ell(cx, by - r * 1.3, r, r * 0.2, edge(P.hot, w * 0.007, 0.5)) +
    pth(`M ${cx + r} ${by - r * 0.96} Q ${cx + r * 1.9} ${by - r * 0.76} ${cx + r * 1.2} ${by - r * 0.2}`, edge(P.amber, w * 0.009, 0.56)) +
    ell(cx, by + r * 0.1, r * 1.7, r * 0.16, edge(P.amber, w * 0.007, 0.36)) +
    Array.from({ length: 3 }, (_, i) =>
      pth(`M ${cx - r * 0.4 + i * r * 0.4} ${by - r * 1.6} Q ${cx - r * 0.24 + i * r * 0.4} ${by - r * 2.0} ${cx - r * 0.4 + i * r * 0.4} ${by - r * 2.4}`, edge(P.hot, w * 0.006, 0.22)),
    ).join("")
  );
};
const subjSetting = (w, by) =>
  litPlate(w / 2, by - w * 0.1, w * 0.26) +
  ln(w * 0.19, by - w * 0.19, w * 0.19, by - w * 0.02, edge(P.amber, w * 0.012, 0.5)) +
  ln(w * 0.81, by - w * 0.19, w * 0.81, by - w * 0.02, edge(P.amber, w * 0.012, 0.5)) +
  glow(w / 2, by - w * 0.14, w * 0.34, P.amber, 0.22);
const subjArch = (w, by) => {
  const cx = w / 2;
  return (
    glow(cx, by - w * 0.4, w * 0.4, P.amber, 0.34) +
    archFill(cx - w * 0.17, by - w * 0.62, w * 0.34, w * 0.62, solid(P.amber, 0.12)) +
    archFill(cx - w * 0.17, by - w * 0.62, w * 0.34, w * 0.62, edge(P.amber, w * 0.01, 0.62)) +
    archFill(cx - w * 0.12, by - w * 0.56, w * 0.24, w * 0.56, edge(P.hot, w * 0.006, 0.26)) +
    litBottle(cx, by - 4, w * 0.07, w * 0.3)
  );
};
const subjCloche = (w, by) => {
  const cx = w / 2;
  const r = w * 0.2;
  return (
    glow(cx, by - r * 0.8, r * 2.6, P.amber, 0.3) +
    pth(`M ${cx - r} ${by - r * 0.1} Q ${cx - r} ${by - r * 1.2} ${cx} ${by - r * 1.2} Q ${cx + r} ${by - r * 1.2} ${cx + r} ${by - r * 0.1} Z`, solid(P.night, 0.78)) +
    pth(`M ${cx - r} ${by - r * 0.1} Q ${cx - r} ${by - r * 1.2} ${cx} ${by - r * 1.2} Q ${cx + r} ${by - r * 1.2} ${cx + r} ${by - r * 0.1} Z`, edge(P.amber, w * 0.01, 0.66)) +
    pth(`M ${cx - r * 0.66} ${by - r * 0.56} Q ${cx - r * 0.4} ${by - r * 1.04} ${cx + r * 0.04} ${by - r * 1.1}`, edge(P.hot, w * 0.008, 0.42)) +
    ell(cx, by - r * 0.1, r * 1.26, r * 0.16, solid(P.night, 0.7)) +
    ell(cx, by - r * 0.1, r * 1.26, r * 0.16, edge(P.amber, w * 0.009, 0.6)) +
    circ(cx, by - r * 1.34, w * 0.022, solid(P.hot, 0.7)) +
    glow(cx, by - r * 1.34, w * 0.08, P.hot, 0.5)
  );
};

/* ------------------------------------------------------------- registry */

const S = 1000;
const SH = 1250;
const G = 900;

const assets = [
  { name: "hero", w: 2000, h: 1250, draw: heroScene, seed: 5 },
  { name: "banner-wide", w: 1920, h: 1000, draw: banquetScene, seed: 9 },
  { name: "portrait-arch", w: 900, h: 1200, draw: windowScene, seed: 13 },
  { name: "jobs-banner", w: 1920, h: 1080, draw: passScene, seed: 17 },

  { name: "svc-recruitment", w: S, h: SH, draw: (w, h) => plate(w, h, subjBell, 21) },
  { name: "svc-hr", w: S, h: SH, draw: (w, h) => plate(w, h, subjLedger, 23) },
  { name: "svc-training", w: S, h: SH, draw: (w, h) => plate(w, h, subjToque, 27) },
  { name: "svc-projects", w: S, h: SH, draw: (w, h) => plate(w, h, subjBuild, 31) },
  { name: "svc-turnaround", w: S, h: SH, draw: (w, h) => plate(w, h, subjChart, 35) },
  { name: "svc-marketing", w: S, h: SH, draw: (w, h) => plate(w, h, subjSign, 39) },
  { name: "svc-franchise", w: S, h: SH, draw: (w, h) => plate(w, h, subjRow, 43) },
  { name: "svc-rating", w: S, h: SH, draw: (w, h) => plate(w, h, subjStars, 47) },
  { name: "svc-events", w: S, h: SH, draw: (w, h) => plate(w, h, subjMarquee, 51) },

  { name: "g-glass", w: G, h: G, draw: (w, h) => tileScene(w, h, subjWine, 61) },
  { name: "g-cup", w: G, h: G, draw: (w, h) => tileScene(w, h, subjCup, 67) },
  { name: "g-setting", w: G, h: G, draw: (w, h) => tileScene(w, h, subjSetting, 71) },
  { name: "g-arch", w: G, h: G, draw: (w, h) => tileScene(w, h, subjArch, 73) },
  { name: "g-cloche", w: G, h: G, draw: (w, h) => tileScene(w, h, subjCloche, 79) },
];

/* ------------------------------------------------------------------- run */

await mkdir(OUT, { recursive: true });

let total = 0;
for (const a of assets) {
  DEFS = [];
  uid = 0;
  const body = a.draw(a.w, a.h);
  const svg = doc(a.w, a.h, body, a.seed ?? 3);
  const file = join(OUT, `${a.name}.webp`);
  const info = await sharp(Buffer.from(svg))
    .resize(a.w, a.h, { fit: "fill", kernel: "lanczos3" })
    .webp({ quality: 86, effort: 4 })
    .toFile(file);
  total += info.size;
  console.log(
    `  ${a.name.padEnd(18)} ${String(a.w).padStart(4)}x${String(a.h).padEnd(5)} ${(info.size / 1024).toFixed(0)} kB`,
  );
}

console.log(`\n${assets.length} images, ${(total / 1024).toFixed(0)} kB total`);
