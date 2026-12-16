#!/usr/bin/env node
/**
 * Content integrity report (Part 01 & Phase 17): lists every "[EDIT]" placeholder,
 * every Sample Project, empty social/doc links and missing CV PDFs, so nothing
 * unconfirmed ships by accident. Exit code 1 with --strict when anything remains.
 *   npm run check:content            # report
 *   npm run check:content -- --strict  # fail (use before launch)
 */
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const strict = process.argv.includes("--strict");
const walk = async (d) => (await Promise.all((await fs.readdir(d, { withFileTypes: true })).map((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? (e.name === "generated" ? [] : walk(p)) : [p];
}))).flat();

const files = (await walk(path.join(root, "content"))).filter((f) => f.endsWith(".ts"));
const edits = [], samples = [], emptyHref = [];
for (const f of files) {
  const rel = path.relative(root, f);
  const lines = (await fs.readFile(f, "utf8")).split("\n");
  lines.forEach((l, i) => {
    if (l.includes("[EDIT")) edits.push(`${rel}:${i + 1}  ${l.trim().slice(0, 110)}`);
    if (/sample:\s*true/.test(l)) samples.push(`${rel}:${i + 1}`);
    if (/href:\s*["']{2}/.test(l)) emptyHref.push(`${rel}:${i + 1}  ${l.trim().slice(0, 90)}`);
  });
}
const cv = [];
for (const v of ["creative", "technical"]) {
  try { await fs.access(path.join(root, `public/cv/somnath-cv-${v}.pdf`)); } catch { cv.push(`public/cv/somnath-cv-${v}.pdf (run npm run build:cv)`); }
}
const section = (t, a) => console.log(`\n${t} — ${a.length}\n${a.map((x) => "  " + x).join("\n") || "  none"}`);
section("[EDIT] placeholders", edits);
section("Sample projects (sample: true)", samples);
section("Empty links (hidden on the site until filled)", emptyHref);
section("Missing CV PDFs", cv);
const total = edits.length + samples.length + cv.length;
console.log(`\n${total ? "⚠" : "✓"} ${total} item(s) need real content before launch.`);
if (strict && total) process.exit(1);
