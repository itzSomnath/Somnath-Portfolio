#!/usr/bin/env node
/**
 * Prints the CV routes to PDF with Playwright (headless Chromium): text stays
 * selectable, fonts are embedded. Then sets Title/Author/Subject with pdf-lib.
 *
 *   npm run build:cv            → builds the site if needed, starts it on :3999, prints both PDFs
 *   CV_BASE_URL=http://localhost:3000 npm run build:cv   → print from a running server
 *
 * Output (stable names so links never break):
 *   public/cv/somnath-cv-creative.pdf
 *   public/cv/somnath-cv-technical.pdf
 */
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { PDFDocument } from "pdf-lib";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public/cv");
const variants = [
  { id: "creative", title: "Somnath — Creative CV", subject: "Photographer · Video Editor" },
  { id: "technical", title: "Somnath — Technical CV", subject: "B.Tech Engineering Student · Developer" },
];

let server;
let base = process.env.CV_BASE_URL;

async function waitFor(url, ms = 60000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not start: ${url}`);
}

try {
  if (!base) {
    try {
      await fs.access(path.join(root, ".next/BUILD_ID"));
    } catch {
      console.log("No production build found — running `next build` first…");
      await new Promise((res, rej) => {
        const b = spawn("npx", ["next", "build"], { cwd: root, stdio: "inherit" });
        b.on("exit", (c) => (c === 0 ? res() : rej(new Error("build failed"))));
      });
    }
    base = "http://localhost:3999";
    server = spawn("npx", ["next", "start", "-p", "3999"], { cwd: root, stdio: "ignore" });
    await waitFor(`${base}/cv/print/creative`);
  }

  await fs.mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const v of variants) {
    await page.goto(`${base}/cv/print/${v.id}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready); // wait for fonts before printing
    const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
    const doc = await PDFDocument.load(pdf);
    doc.setTitle(v.title);
    doc.setAuthor("Somnath");
    doc.setSubject(v.subject);
    doc.setCreator("somnath-portfolio · scripts/build-cv.mjs");
    doc.setKeywords(["CV", "Somnath", ...v.subject.split(" · ")]);
    const bytes = await doc.save();
    const file = path.join(outDir, `somnath-cv-${v.id}.pdf`);
    await fs.writeFile(file, bytes);
    const kb = (bytes.length / 1024).toFixed(0);
    console.log(`✓ ${path.relative(root, file)}  ${kb} KB  · ${doc.getPageCount()} page(s)`);
    if (bytes.length > 1024 * 1024) console.warn("  ⚠ over 1 MB — reduce the passport photo size");
  }
  await browser.close();
} finally {
  server?.kill();
}
