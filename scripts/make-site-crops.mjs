#!/usr/bin/env node
/**
 * Art-directed crops of the personal photographs (Part 04) from media-masters/amar-chobi/.
 * Crop plus, where `grade` is set, normal global photographic adjustments only: a slight
 * contrast lift and a soft vignette centred on the face (darkens the corners, so stray
 * highlights recede). No local retouching, nothing added, the face is never altered. The face position (fx, fy as 0–1 of the
 * master) is placed at `faceAt` of the crop height, so every crop keeps the same framing.
 *   npm run media:crops
 * Writes public/images/site/<name>.webp (≤ 2560 px, WebP q82, metadata stripped) + blur entries.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const masters = path.join(root, "media-masters/amar-chobi");
const outDir = path.join(root, "public/images/site");
const blurFile = path.join(root, "content/generated/blur.json");

/**
 * Background clean-ups requested by the owner (pixels in the master). Only plain background
 * areas — never a person. The spot is covered with the surrounding background tone, feathered.
 * 16 Dec 2026: stray light orb top-left of hero.jpg removed at Somnath's request.
 */
const CLEANUPS = {
  "hero.jpg": [{ x: 661, y: 1187, r: 420 }],
};

/** Edit fx/fy if you replace a photo: the centre of the face in the master, 0–1. */
const CROPS = [
  { master: "hero.jpg", name: "portrait-4x5", ratio: 4 / 5, fx: 0.52, fy: 0.34, faceAt: 0.36, grade: true },
  { master: "hero.jpg", name: "portrait-3x4", ratio: 3 / 4, fx: 0.52, fy: 0.34, faceAt: 0.36, grade: true },
  { master: "about.jpg", name: "about-3x4", ratio: 3 / 4, fx: 0.5, fy: 0.35, faceAt: 0.38 },
  { master: "profile.jpg", name: "profile-1x1", ratio: 1, fx: 0.5, fy: 0.4, faceAt: 0.45 },
  { master: "band.jpg", name: "band-16x9", ratio: 16 / 9, fx: 0.5, fy: 0.5, faceAt: 0.5 },
  // Square on phones (not 4:5) so the lettering across band.jpg is never cut
  { master: "band.jpg", name: "band-1x1", ratio: 1, fx: 0.508, fy: 0.5, faceAt: 0.5 },
  // Homepage discipline cards (3:2; the card shows a centred 4:3 window)
  { master: "card-coding.jpg", name: "card-coding-4x3", ratio: 4 / 3, fx: 0.5, fy: 0.5, faceAt: 0.5, padTo: 4 / 3 },
  { master: "card-editing.jpg", name: "card-editing-3x2", ratio: 3 / 2, fx: 0.5, fy: 0.5, faceAt: 0.5 },
  // 16:9 artwork with wide lettering: extend it to 4:3 with a blurred fill so the
  // card's 4:3 window shows the whole word with a margin
  { master: "card-photography.jpg", name: "card-photography-4x3", ratio: 4 / 3, fx: 0.5, fy: 0.5, faceAt: 0.5, padTo: 4 / 3 },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const blur = JSON.parse(await fs.readFile(blurFile, "utf8").catch(() => "{}"));
await fs.mkdir(outDir, { recursive: true });

for (const c of CROPS) {
  const src = path.join(masters, c.master);
  try { await fs.access(src); } catch { continue; }
  let master = await sharp(src).rotate().toBuffer();
  if (c.padTo) {
    const m = await sharp(master).metadata();
    const extra = Math.max(0, Math.round(m.width / c.padTo) - m.height);
    if (extra) {
      // Soft fill: the photo itself, scaled to cover and heavily blurred, behind the original
      const H2 = m.height + extra;
      const bg = await sharp(master).resize(m.width, H2, { fit: "cover" }).blur(80).toBuffer();
      // Feather the photo's top and bottom edges so no seam shows against the fill
      const fade = `<svg xmlns="http://www.w3.org/2000/svg" width="${m.width}" height="${m.height}"><defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1">` +
        `<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.22" stop-color="#fff" stop-opacity="1"/>` +
        `<stop offset="0.78" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
        `<rect width="100%" height="100%" fill="url(#f)"/></svg>`;
      const feathered = await sharp(master).ensureAlpha().composite([{ input: Buffer.from(fade), blend: "dest-in" }]).png().toBuffer();
      master = await sharp(bg).composite([{ input: feathered, top: Math.floor(extra / 2), left: 0 }]).toBuffer();
    }
  }
  const { width: W, height: H } = await sharp(master).metadata();
  for (const spot of CLEANUPS[c.master] ?? []) {
    // sample the background just outside the spot (left and right), use the darker of the two
    const sample = async (dx) => {
      // stats() reads the pipeline's input, so cut the region out to a buffer first
      const region = await sharp(master)
        .extract({ left: clamp(spot.x + dx - 60, 0, W - 120), top: clamp(spot.y - 60, 0, H - 120), width: 120, height: 120 })
        .toBuffer();
      const { channels } = await sharp(region).stats();
      return channels.slice(0, 3).map((ch) => Math.round(ch.mean));
    };
    const [a, b] = await Promise.all([sample(-spot.r - 80), sample(spot.r + 80)]);
    const tone = a.reduce((x, y) => x + y) < b.reduce((x, y) => x + y) ? a : b;
    const patch = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g">` +
        `<stop offset="0.55" stop-color="rgb(${tone})" stop-opacity="1"/><stop offset="1" stop-color="rgb(${tone})" stop-opacity="0"/>` +
        `</radialGradient></defs><circle cx="${spot.x}" cy="${spot.y}" r="${spot.r}" fill="url(#g)"/></svg>`,
    );
    master = await sharp(master).composite([{ input: patch }]).toBuffer();
  }
  // largest window of the requested ratio that fits the master
  let w = W, h = Math.round(W / c.ratio);
  if (h > H) { h = H; w = Math.round(H * c.ratio); }
  const left = clamp(Math.round(c.fx * W - w / 2), 0, W - w);
  const top = clamp(Math.round(c.fy * H - c.faceAt * h), 0, H - h);
  const dest = path.join(outDir, `${c.name}.webp`);
  let pipeline = sharp(master)
    .extract({ left, top, width: w, height: h })
    .resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true });
  if (c.grade) {
    const buf = await pipeline.linear(1.05, -4).toBuffer({ resolveWithObject: true });
    const { width: rw, height: rh } = buf.info;
    const cx = ((c.fx * W - left) / w) * 100;
    const cy = c.faceAt * 100 + 8;
    const vignette = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${rw}" height="${rh}"><defs><radialGradient id="v" cx="${cx}%" cy="${cy}%" r="75%">` +
        `<stop offset="0.45" stop-color="#fff"/><stop offset="1" stop-color="#5a5a5a"/></radialGradient></defs>` +
        `<rect width="100%" height="100%" fill="url(#v)"/></svg>`,
    );
    pipeline = sharp(buf.data).composite([{ input: vignette, blend: "multiply" }]);
  }
  const info = await pipeline
    .toColourspace("srgb")
    .webp({ quality: 82, effort: 5 })
    .toFile(dest);
  const tiny = await sharp(dest).resize(16).webp({ quality: 40 }).toBuffer();
  blur[`/images/site/${c.name}.webp`] = `data:image/webp;base64,${tiny.toString("base64")}`;
  console.log(`✓ /images/site/${c.name}.webp  ${info.width}×${info.height}  (from ${c.master}, crop ${w}×${h} at ${left},${top})`);
}
await fs.writeFile(blurFile, JSON.stringify(blur, null, 0) + "\n");
