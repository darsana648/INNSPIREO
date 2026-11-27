/**
 * Builds every image in public/images from real hospitality photography.
 *
 *   node scripts/fetch-photos.mjs          # use cached originals if present
 *   node scripts/fetch-photos.mjs --force  # re-download originals
 *
 * Source: Unsplash. The Unsplash License grants free use, including
 * commercially, with no permission or attribution required —
 * https://unsplash.com/license. Photographer credits are listed in
 * CREDITS.md as a courtesy.
 *
 * Originals are cached in .photo-cache/ (gitignored). Only the processed
 * WebP files are committed, so a build never needs the network.
 *
 * Each photo is cropped to its slot and given a light grade — slightly
 * darker, slightly desaturated, with a soft-light wash of the brand green —
 * so a page of them reads as one set rather than a stock-photo grab bag.
 */

import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "images");
const CACHE = join(ROOT, ".photo-cache");
const FORCE = process.argv.includes("--force");

const BRAND = { r: 16, g: 43, b: 42 }; // --color-ground

/* ------------------------------------------------------------- manifest */

/**
 * slot          output filename (without extension)
 * id            Unsplash photo id
 * w, h          output pixels
 * what          subject, for CREDITS.md and for future swapping
 * pos           crop gravity when the aspect differs
 */
const PHOTOS = [
  // --- banners ---------------------------------------------------------
  {
    slot: "hero",
    id: "photo-1517248135467-4c7edcad34c4",
    w: 2400,
    h: 1350,
    what: "Dark modern dining room, brass screens and low light",
    pos: "centre",
  },
  {
    slot: "banner-wide",
    id: "photo-1414235077428-338989a2e8c0",
    w: 1920,
    h: 1080,
    what: "Plated course being served at a candlelit table",
    pos: "centre",
  },
  {
    slot: "about-banner",
    id: "photo-1550966871-3ed3cdb5ed0c",
    w: 1920,
    h: 1080,
    what: "Formal dining room laid for service",
    pos: "centre",
  },
  {
    slot: "services-banner",
    id: "photo-1552566626-52f8b828add9",
    w: 1920,
    h: 1080,
    what: "Restaurant interior seen across the room",
    pos: "centre",
  },
  {
    slot: "contact-banner",
    id: "photo-1555396273-367ea4eb4db5",
    w: 1920,
    h: 1080,
    what: "Cafe interior with planting and daylight",
    pos: "centre",
  },
  {
    slot: "jobs-banner",
    id: "photo-1600565193348-f74bd3c7ccdf",
    w: 1920,
    h: 1080,
    what: "Chef working a flame on the line",
    pos: "centre",
  },

  // --- portraits -------------------------------------------------------
  {
    slot: "portrait-arch",
    id: "photo-1577219491135-ce391730fb2c",
    w: 900,
    h: 1200,
    what: "Chef plating a dish under pass lamps",
    pos: "north",
  },
  {
    slot: "team-kitchen",
    id: "photo-1428515613728-6b4607e44363",
    w: 900,
    h: 1200,
    what: "Kitchen brigade at work, seen from behind",
    pos: "centre",
  },

  // --- services --------------------------------------------------------
  {
    slot: "svc-recruitment",
    id: "photo-1428515613728-6b4607e44363",
    w: 1000,
    h: 1250,
    what: "Kitchen brigade at work",
    pos: "centre",
  },
  {
    slot: "svc-hr",
    id: "photo-1551632436-cbf8dd35adfa",
    w: 1000,
    h: 1250,
    what: "Restaurant floor with staff on service",
    pos: "centre",
  },
  {
    slot: "svc-training",
    id: "photo-1551218808-94e220e084d2",
    w: 1000,
    h: 1250,
    what: "Hands preparing vegetables on the board",
    pos: "centre",
  },
  {
    slot: "svc-projects",
    id: "photo-1571896349842-33c89424de2d",
    w: 1000,
    h: 1250,
    what: "New resort property at the waterside",
    pos: "centre",
  },
  {
    slot: "svc-turnaround",
    id: "photo-1572116469696-31de0f17cc34",
    w: 1000,
    h: 1250,
    what: "Back bar under warm filament bulbs",
    pos: "centre",
    // the right of this frame carries another venue's neon sign
    preCrop: { left: 0, width: 0.66 },
  },
  {
    slot: "svc-marketing",
    id: "photo-1600891964599-f61ba0e24092",
    w: 1000,
    h: 1250,
    what: "Table spread shot from above",
    pos: "centre",
  },
  {
    slot: "svc-franchise",
    id: "photo-1566073771259-6a8506099945",
    w: 1000,
    h: 1250,
    what: "Resort pool and pavilion at dusk",
    pos: "centre",
  },
  {
    slot: "svc-rating",
    id: "photo-1590490360182-c33d57733427",
    w: 1000,
    h: 1250,
    what: "Hotel suite interior",
    pos: "centre",
  },
  {
    slot: "svc-events",
    id: "photo-1498837167922-ddd27525d352",
    w: 1000,
    h: 1250,
    what: "Catering spread laid out in bowls",
    pos: "centre",
  },

  // --- gallery squares -------------------------------------------------
  {
    slot: "g-glass",
    id: "photo-1470337458703-46ad1756a187",
    w: 900,
    h: 900,
    what: "Cocktail poured over ice",
    pos: "centre",
  },
  {
    slot: "g-cup",
    id: "photo-1484723091739-30a097e8f929",
    w: 900,
    h: 900,
    what: "Dessert plated with fruit",
    pos: "centre",
  },
  {
    slot: "g-setting",
    id: "photo-1504674900247-0877df9cc836",
    w: 900,
    h: 900,
    what: "Plated courses shot from above",
    pos: "centre",
  },
  {
    slot: "g-arch",
    id: "photo-1514933651103-005eec06c04b",
    w: 900,
    h: 900,
    what: "Back bar lined with bottles",
    pos: "centre",
  },
  {
    slot: "g-cloche",
    id: "photo-1540189549336-e6e99c3679fe",
    w: 900,
    h: 900,
    what: "Salad plated on dark china",
    pos: "centre",
  },
];

/* -------------------------------------------------------------- helpers */

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

/** Download the original once, then reuse it on later runs. */
async function original(id) {
  const file = join(CACHE, `${id}.jpg`);
  if (!FORCE && (await exists(file))) return readFile(file);

  const url = `https://images.unsplash.com/${id}?w=2600&q=85&fm=jpg&fit=max`;
  const res = await fetch(url, { headers: { "User-Agent": "site-build/1.0" } });
  if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(CACHE, { recursive: true });
  await writeFile(file, buf);
  return buf;
}

/**
 * Crop to the slot, then grade: pull brightness and saturation down a touch
 * and lay a soft-light wash of the brand green over the whole frame.
 */
async function render(buf, p) {
  let src = buf;

  // optional crop of the original, as fractions, before the slot crop —
  // used to keep third-party signage or dead space out of frame
  if (p.preCrop) {
    const meta = await sharp(buf).metadata();
    src = await sharp(buf)
      .extract({
        left: Math.round((p.preCrop.left ?? 0) * meta.width),
        top: Math.round((p.preCrop.top ?? 0) * meta.height),
        width: Math.round((p.preCrop.width ?? 1) * meta.width),
        height: Math.round((p.preCrop.height ?? 1) * meta.height),
      })
      .toBuffer();
  }

  const base = await sharp(src)
    .resize(p.w, p.h, { fit: "cover", position: p.pos ?? "centre" })
    .modulate({ brightness: 0.94, saturation: 0.88 })
    .toColourspace("srgb")
    .toBuffer();

  const wash = await sharp({
    create: {
      width: p.w,
      height: p.h,
      channels: 4,
      background: { ...BRAND, alpha: 0.42 },
    },
  })
    .png()
    .toBuffer();

  return sharp(base)
    .composite([{ input: wash, blend: "soft-light" }])
    .webp({ quality: 82, effort: 5 })
    .toBuffer();
}

/* ------------------------------------------------------------------- run */

await mkdir(OUT, { recursive: true });

let total = 0;
const credits = [];

for (const p of PHOTOS) {
  const src = await original(p.id);
  const out = await render(src, p);
  const file = join(OUT, `${p.slot}.webp`);
  await writeFile(file, out);
  total += out.length;
  credits.push(p);
  console.log(
    `  ${p.slot.padEnd(18)} ${String(p.w).padStart(4)}x${String(p.h).padEnd(5)} ${(out.length / 1024).toFixed(0).padStart(4)} kB   ${p.what}`,
  );
}

/* credits file, so the provenance of every image is recorded in the repo */
const seen = new Map();
for (const c of credits) if (!seen.has(c.id)) seen.set(c.id, c);

await writeFile(
  join(ROOT, "CREDITS.md"),
  `# Image credits

Every photograph in \`public/images\` comes from [Unsplash](https://unsplash.com).
The [Unsplash License](https://unsplash.com/license) grants free use, including
commercial use, with no permission or attribution required. The list below is
recorded so each image can be traced, re-downloaded or swapped.

Regenerate with \`npm run photos\`. Originals are cached in \`.photo-cache/\`
(gitignored); only the processed WebP files are committed.

| Slot | Subject | Unsplash photo |
|---|---|---|
${credits
  .map(
    (c) =>
      `| \`${c.slot}.webp\` | ${c.what} | [${c.id}](https://unsplash.com/photos/${c.id.replace(/^photo-/, "")}) |`,
  )
  .join("\n")}

${seen.size} distinct photographs across ${credits.length} slots.
`,
  "utf8",
);

console.log(`\n${PHOTOS.length} images, ${(total / 1024 / 1024).toFixed(2)} MB total`);
console.log("CREDITS.md written");
