#!/usr/bin/env node
/**
 * Favicon & app icons (Part 03): graphite square, cream "S", one gold dot.
 * Writes app/icon.svg, app/apple-icon.png (180), app/favicon.ico (16/32/48),
 * public/icon-512.png and docs/brand/icon.svg. Pixel-check the 16px version.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const fontB64 = (await fs.readFile(path.join(root, "assets/og-fonts/cormorant-garamond-latin-600-normal.woff"))).toString("base64");

// Vector "S" is drawn as text with the embedded font for the SVG favicon; PNGs are rasterised
// from the same SVG (librsvg falls back to Georgia if @font-face is unsupported).
const svg = (size, embedFont = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  ${embedFont ? `<style>@font-face{font-family:C;src:url(data:font/woff;base64,${fontB64}) format("woff");font-weight:600}</style>` : ""}
  <rect width="64" height="64" rx="6" fill="#302F2B"/>
  <text x="31" y="47" text-anchor="middle" font-family="C, Cormorant Garamond, Georgia, serif" font-weight="600" font-size="46" fill="#F7F4ED">S</text>
  <circle cx="49" cy="44" r="3.6" fill="#B99B70"/>
</svg>`;

await fs.writeFile(path.join(root, "app/icon.svg"), svg(64, false));
await fs.mkdir(path.join(root, "docs/brand"), { recursive: true });
await fs.writeFile(path.join(root, "docs/brand/icon.svg"), svg(64, false));

const png = (s) => sharp(Buffer.from(svg(s, false)), { density: 72 * (s / 64) * 2 }).resize(s, s).png().toBuffer();
await fs.writeFile(path.join(root, "app/apple-icon.png"), await png(180));
await fs.writeFile(path.join(root, "public/icon-512.png"), await png(512));

// ICO container with embedded PNGs
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = Buffer.alloc(16 * sizes.length);
sizes.forEach((s, i) => {
  const o = i * 16;
  dir.writeUInt8(s, o); dir.writeUInt8(s, o + 1); dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(pngs[i].length, o + 8); dir.writeUInt32LE(offset, o + 12);
  offset += pngs[i].length;
});
await fs.writeFile(path.join(root, "app/favicon.ico"), Buffer.concat([header, dir, ...pngs]));
console.log("✓ app/icon.svg, app/apple-icon.png, app/favicon.ico, public/icon-512.png");
