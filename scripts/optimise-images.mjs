#!/usr/bin/env node
/**
 * Image pipeline (Part 06): media-masters/<folder>/*.{jpg,jpeg,png,tif,tiff,webp}
 *   → public/images/<folder>/<name>.webp  (long edge ≤ 2560, quality 82, sRGB,
 *     ALL metadata stripped incl. GPS — EXIF you want to show goes in the content file)
 *   → content/generated/blur.json entry (16px blurDataURL)
 * next/image then serves the AVIF/WebP ladder (480…2560) from this single master.
 *
 *   npm run media:images                 # every folder in media-masters/
 *   npm run media:images -- photography  # one folder
 * Masters stay out of git (media-masters/ is gitignored); keep them backed up.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const masters = path.join(root, "media-masters");
const out = path.join(root, "public/images");
const blurFile = path.join(root, "content/generated/blur.json");
const only = process.argv[2];
const MAX = 2560;
const EXT = /\.(jpe?g|png|tiff?|webp)$/i;

try { await fs.access(masters); } catch { console.error(`No ${path.relative(root, masters)}/ folder. Create it and add sub-folders of original images.`); process.exit(1); }

const blur = JSON.parse(await fs.readFile(blurFile, "utf8").catch(() => "{}"));
const folders = (await fs.readdir(masters, { withFileTypes: true })).filter((d) => d.isDirectory() && (!only || d.name === only));
let count = 0;
for (const dir of folders) {
  const files = (await fs.readdir(path.join(masters, dir.name))).filter((f) => EXT.test(f));
  await fs.mkdir(path.join(out, dir.name), { recursive: true });
  for (const f of files) {
    const name = f.replace(EXT, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const src = path.join(masters, dir.name, f);
    const dest = path.join(out, dir.name, `${name}.webp`);
    const img = sharp(src).rotate(); // honour orientation, then metadata is dropped (sharp strips by default)
    const meta = await img.metadata();
    const { info } = await img
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .toColourspace("srgb")
      .webp({ quality: 82, effort: 5 })
      .toFile(dest);
    const tiny = await sharp(dest).resize(16).webp({ quality: 40 }).toBuffer();
    const key = `/images/${dir.name}/${name}.webp`;
    blur[key] = `data:image/webp;base64,${tiny.toString("base64")}`;
    console.log(`✓ ${key}  ${info.width}×${info.height}  (from ${meta.width}×${meta.height}, metadata stripped)`);
    count++;
  }
}
await fs.writeFile(blurFile, JSON.stringify(blur, null, 0) + "\n");
console.log(`\n${count} image(s) processed. Use the printed path and w×h in the project's content file.`);
