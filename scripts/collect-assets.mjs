#!/usr/bin/env node
/**
 * Copies the files that never change out of a finished build into .assets/, ready to upload to a second
 * host (docs/TRAFFIC.md). Nothing private: the same files are public on the site itself.
 */
import fs from "node:fs";

const out = ".assets";
fs.rmSync(out, { recursive: true, force: true });
for (const [from, to] of [[".next/static", "_next/static"], ["public/img", "img"], ["public/images/logos", "images/logos"], ["public/videos", "videos"]]) {
  fs.cpSync(from, `${out}/${to}`, { recursive: true, filter: (f) => !/(^|\/)\.(done|DS_Store)$/.test(f) });
}
// Cloudflare Pages reads this file. Fonts need the Allow-Origin line; noindex keeps the copy out of search results.
const always = "  Cache-Control: public, max-age=31536000, immutable\n";
fs.writeFileSync(`${out}/_headers`, `/*\n  Access-Control-Allow-Origin: *\n  X-Content-Type-Options: nosniff\n  X-Robots-Tag: noindex\n/_next/static/*\n${always}/img/*\n${always}`);
const files = fs.readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).length;
console.log(`${out}: ${files} files`);
