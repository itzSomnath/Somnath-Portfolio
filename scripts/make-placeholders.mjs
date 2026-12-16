#!/usr/bin/env node
/**
 * Renders every labelled placeholder image referenced by `sampleImage(...)` in
 * /content, plus a blur preview for each, into:
 *   public/images/samples/<name>.webp
 *   content/generated/blur.json   (merged — real images keep their entries)
 *
 * Usage: npm run media:placeholders
 * Real photographs: use scripts/optimise-images.mjs instead.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public/images/samples");
const blurFile = path.join(root, "content/generated/blur.json");

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.tsx?$/.test(e.name)) out.push(p);
  }
  return out;
}

const RE = /sampleImage\(\s*"([^"]+)",\s*(\d+),\s*(\d+),\s*"([^"]*)"/g;
const found = new Map();
for (const file of await walk(path.join(root, "content"))) {
  const src = await fs.readFile(file, "utf8");
  for (const m of src.matchAll(RE)) found.set(m[1], { name: m[1], w: +m[2], h: +m[3], label: m[4] });
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svgFor({ name, w, h, label }) {
  const min = Math.min(w, h);
  const pad = Math.round(min * 0.045);
  const fs1 = Math.max(18, Math.round(min * 0.034));
  const fs2 = Math.max(13, Math.round(min * 0.022));
  const prefix = name.split("-")[0];
  const tone = {
    ve: ["#EFE7DA", "#E3D8C6"],
    ph: ["#F1EBE0", "#E2D9CA"],
    en: ["#EEE9DF", "#E1DACD"],
    co: ["#F4F0E8", "#E5DED2"],
  }[prefix] ?? ["#EEE8DC", "#E2D9C9"];
  let pattern = "";
  if (prefix === "en" || name.includes("diagram") || name.includes("engineering")) {
    const step = Math.round(min / 14);
    pattern = `<defs><pattern id="g" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M ${step} 0 L 0 0 0 ${step}" fill="none" stroke="#D9D0C0" stroke-width="1"/></pattern></defs><rect x="${pad}" y="${pad}" width="${w - 2 * pad}" height="${h - 2 * pad}" fill="url(#g)"/>`;
  }
  if (prefix === "co" || name.includes("coding")) {
    const bar = Math.round(h * 0.06);
    pattern += `<rect x="${pad}" y="${pad}" width="${w - 2 * pad}" height="${bar}" fill="#FFFFFF" stroke="#E5DED2"/>` +
      [0, 1, 2].map((i) => `<circle cx="${pad + bar * 0.6 + i * bar * 0.5}" cy="${pad + bar / 2}" r="${bar * 0.13}" fill="#D9D0C0"/>`).join("") +
      [0.32, 0.44, 0.56, 0.68].map((y, i) => `<rect x="${w * 0.14}" y="${h * y}" width="${w * (0.5 - i * 0.07)}" height="${Math.max(6, h * 0.018)}" rx="2" fill="#E5DED2"/>`).join("");
  }
  // No play glyph: the video components draw their own play affordance.
  const play = "";
  // video posters carry a centred play button in the UI — keep the label clear of it
  const cy = /POSTER|REEL|FRAME/i.test(label) ? h * 0.72 : h / 2;
  const [l1, l2] = label.split(/ · (.+)/);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tone[0]}"/><stop offset="1" stop-color="${tone[1]}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  ${pattern}
  <rect x="${pad}" y="${pad}" width="${w - 2 * pad}" height="${h - 2 * pad}" fill="none" stroke="#CFC4B2" stroke-width="${Math.max(1, min * 0.0015)}"/>
  ${play}
  <rect x="${w / 2 - fs1 * 0.7}" y="${cy - fs1 * 1.25}" width="${fs1 * 1.4}" height="${Math.max(2, fs1 * 0.08)}" fill="#B99B70"/>
  <text x="50%" y="${cy + fs1 * 0.35}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="${fs1}" letter-spacing="${fs1 * 0.22}" fill="#676659">${esc(l1)}</text>
  ${l2 ? `<text x="50%" y="${cy + fs1 * 0.35 + fs2 * 2}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="500" font-size="${fs2}" letter-spacing="${fs2 * 0.12}" fill="#898875">${esc(l2)}</text>` : ""}
  <text x="${pad * 1.6}" y="${h - pad * 1.6}" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="${fs2}" letter-spacing="${fs2 * 0.25}" fill="#A49A89">SAMPLE</text>
</svg>`;
}

await fs.mkdir(outDir, { recursive: true });
let blur = {};
try { blur = JSON.parse(await fs.readFile(blurFile, "utf8")); } catch {}

let n = 0;
for (const spec of found.values()) {
  const svg = Buffer.from(svgFor(spec));
  const file = path.join(outDir, `${spec.name}.webp`);
  await sharp(svg).webp({ quality: 80 }).toFile(file);
  const tiny = await sharp(svg).resize(16).webp({ quality: 40 }).toBuffer();
  blur[`/images/samples/${spec.name}.webp`] = `data:image/webp;base64,${tiny.toString("base64")}`;
  n++;
}
await fs.writeFile(blurFile, JSON.stringify(blur, null, 2) + "\n");
console.log(`Rendered ${n} placeholder images → public/images/samples/ and updated content/generated/blur.json`);
