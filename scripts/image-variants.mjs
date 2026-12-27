#!/usr/bin/env node
/**
 * Every size of every picture, made once at build time (npm run build), so that a visit never makes
 * the host resize an image: the free plan allows only 5,000 resizes a month.
 *
 *   public/images/coding/x.webp → public/img/<version>/coding/x-<width>.avif   (all WIDTHS)
 *                               → public/img/<version>/coding/x-<width>.webp   (WEBP_WIDTHS, for old browsers)
 *
 * <version> is a hash of the pictures and the settings below, so the files can be cached for a year.
 * Finished files are kept in .next/cache/img, which the host keeps between builds: only new pictures cost time.
 * The site picks the files in lib/image-loader.ts. public/img is generated: never commit or edit it.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Keep in step with images.deviceSizes + images.imageSizes in next.config.ts (it reads them from here) */
export const DEVICE_WIDTHS = [480, 640, 960, 1280, 1600, 2560];
export const SMALL_WIDTHS = [96, 192, 400];
const WIDTHS = [...SMALL_WIDTHS, ...DEVICE_WIDTHS];
const WEBP_WIDTHS = [640, 1600];
const SETTINGS = { avif: (w) => (w >= 1600 ? 54 : 48), webp: (w) => (w >= 1600 ? 80 : 74), effort: 2 }; // effort 4 needs 7 times longer for 5 % smaller files

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "public/images");
const target = path.join(root, "public/img");
const cache = path.join(root, ".next/cache/img");

const hash = (...parts) => { const h = createHash("sha256"); parts.forEach((p) => h.update(p)); return h.digest("hex").slice(0, 16); };
const settingsKey = JSON.stringify([WIDTHS, WEBP_WIDTHS, WIDTHS.map(SETTINGS.avif), WEBP_WIDTHS.map(SETTINGS.webp), SETTINGS.effort]);

function pictures() {
  return fs.readdirSync(source, { recursive: true }).map(String).filter((f) => f.endsWith(".webp")).sort()
    .map((name) => ({ name, key: hash(fs.readFileSync(path.join(source, name))) }));
}

export function imageVersion(list = pictures()) {
  return hash(settingsKey, ...list.map((p) => p.name + p.key)).slice(0, 10);
}
export const variantsReady = (version) => fs.existsSync(path.join(target, version, ".done"));

async function build() {
  const list = pictures(), version = imageVersion(list), dir = path.join(target, version);
  if (variantsReady(version)) return console.log(`Pictures: ${version} is ready`);
  const sharp = (await import("sharp")).default;
  fs.mkdirSync(cache, { recursive: true });
  const t = Date.now(), used = new Set();
  let made = 0;
  const queue = [...list];
  await Promise.all(Array.from({ length: Math.max(2, os.availableParallelism() >> 1) }, async () => {
    for (let p; (p = queue.shift()); ) {
      const file = path.join(source, p.name), { width: full } = await sharp(file).metadata();
      const out = path.join(dir, p.name.slice(0, -5));
      fs.mkdirSync(path.dirname(out), { recursive: true });
      for (const [format, widths] of [["avif", WIDTHS], ["webp", WEBP_WIDTHS]]) {
        for (const w of widths) {
          // Never enlarged: a width above the original is the original width in another file name
          const real = Math.min(w, full), quality = SETTINGS[format](w);
          const kept = path.join(cache, `${p.key}-${real}-q${quality}e${SETTINGS.effort}.${format}`);
          used.add(path.basename(kept));
          if (!fs.existsSync(kept)) {
            const part = `${kept}.${hash(p.name)}.tmp`; // two pictures can have the same content
            await sharp(file).resize({ width: real })[format]({ quality, effort: SETTINGS.effort }).toFile(part);
            fs.renameSync(part, kept);
            made++;
          }
          fs.copyFileSync(kept, `${out}-${w}.${format}`);
        }
      }
    }
  }));
  fs.writeFileSync(path.join(dir, ".done"), "");
  // Generated files of older versions
  for (const d of fs.readdirSync(target)) if (d !== version) fs.rmSync(path.join(target, d), { recursive: true });
  for (const f of fs.readdirSync(cache)) if (!used.has(f)) fs.rmSync(path.join(cache, f));
  console.log(`Pictures: ${version}, ${list.length} originals, ${made} new files in ${Math.round((Date.now() - t) / 1000)} s`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // No top-level await: next.config.ts loads this file with require()
  build().catch((e) => { console.error(e); process.exit(1); });
}
