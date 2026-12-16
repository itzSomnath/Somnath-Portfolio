#!/usr/bin/env node
/**
 * Art-directed crops of the personal photographs (Part 04) from media-masters/amar-chobi/.
 * Crop only — no retouching, no generated pixels. The face position (fx, fy as 0–1 of the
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

/** Edit fx/fy if you replace a photo: the centre of the face in the master, 0–1. */
const CROPS = [
  { master: "hero.jpg", name: "hero-4x5", ratio: 4 / 5, fx: 0.52, fy: 0.34, faceAt: 0.36 },
  { master: "hero.jpg", name: "hero-3x4", ratio: 3 / 4, fx: 0.52, fy: 0.34, faceAt: 0.36 },
  { master: "about.jpg", name: "about-3x4", ratio: 3 / 4, fx: 0.5, fy: 0.35, faceAt: 0.38 },
  { master: "profile.jpg", name: "profile-1x1", ratio: 1, fx: 0.5, fy: 0.4, faceAt: 0.45 },
  { master: "band.jpg", name: "band-16x9", ratio: 16 / 9, fx: 0.5, fy: 0.5, faceAt: 0.5 },
  { master: "band.jpg", name: "band-4x5", ratio: 4 / 5, fx: 0.5, fy: 0.5, faceAt: 0.5 },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const blur = JSON.parse(await fs.readFile(blurFile, "utf8").catch(() => "{}"));
await fs.mkdir(outDir, { recursive: true });

for (const c of CROPS) {
  const src = path.join(masters, c.master);
  try { await fs.access(src); } catch { continue; }
  const img = sharp(src).rotate();
  const { width: W, height: H } = await img.metadata();
  // largest window of the requested ratio that fits the master
  let w = W, h = Math.round(W / c.ratio);
  if (h > H) { h = H; w = Math.round(H * c.ratio); }
  const left = clamp(Math.round(c.fx * W - w / 2), 0, W - w);
  const top = clamp(Math.round(c.fy * H - c.faceAt * h), 0, H - h);
  const dest = path.join(outDir, `${c.name}.webp`);
  const info = await sharp(src).rotate()
    .extract({ left, top, width: w, height: h })
    .resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb")
    .webp({ quality: 82, effort: 5 })
    .toFile(dest);
  const tiny = await sharp(dest).resize(16).webp({ quality: 40 }).toBuffer();
  blur[`/images/site/${c.name}.webp`] = `data:image/webp;base64,${tiny.toString("base64")}`;
  console.log(`✓ /images/site/${c.name}.webp  ${info.width}×${info.height}  (from ${c.master}, crop ${w}×${h} at ${left},${top})`);
}
await fs.writeFile(blurFile, JSON.stringify(blur, null, 0) + "\n");
