#!/usr/bin/env node
/**
 * Generates small DEV-ONLY sample loops (WebM/VP9) with headless Chromium, so the
 * video wall, player controls and autoplay rules can be tested before real edits exist.
 * Output: public/videos/samples/*.webm
 *
 * Real videos: export from DaVinci Resolve, then encode with ffmpeg (see
 * docs/VIDEO-PIPELINE.md) and host them on object storage (Cloudflare R2).
 * Usage: npm run media:videos
 */
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "public/videos/samples");
await fs.mkdir(out, { recursive: true });

const specs = [
  { name: "cinematic-16x9", w: 640, h: 360, sec: 12, title: "SAMPLE CINEMATIC EDIT" },
  { name: "reel-festival", w: 360, h: 640, sec: 8, title: "SAMPLE REEL · FESTIVAL" },
  { name: "short-01", w: 360, h: 640, sec: 8, title: "SAMPLE SHORT" },
  { name: "reel-02", w: 360, h: 640, sec: 8, title: "SAMPLE REEL" },
  { name: "reel-experiment", w: 360, h: 640, sec: 8, title: "SAMPLE EXPERIMENT" },
  { name: "reel-03", w: 360, h: 640, sec: 8, title: "SAMPLE EVENT REEL" },
  { name: "demo-recording", w: 640, h: 400, sec: 8, title: "SAMPLE DEMO RECORDING" },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent("<html><body style='margin:0;background:#F7F4ED'></body></html>");

for (const s of specs) {
  const b64 = await page.evaluate(async ({ w, h, sec, title, seed }) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const stream = c.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 450_000 });
    const chunks = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const done = new Promise((r) => (rec.onstop = r));
    rec.start(250);
    const t0 = performance.now();
    await new Promise((resolve) => {
      function frame() {
        const t = (performance.now() - t0) / 1000;
        const p = (t % sec) / sec;
        // Warm cream base with a slow moving ivory/beige band
        const g = ctx.createLinearGradient(0, 0, w, h);
        const hue = 36 + Math.sin(p * Math.PI * 2 + seed) * 4;
        g.addColorStop(0, `hsl(${hue}, 38%, 93%)`);
        g.addColorStop(1, `hsl(${hue + 2}, 28%, 84%)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 5; i++) {
          const x = ((p * 1.4 + i / 5) % 1.2 - 0.1) * w;
          ctx.fillStyle = `rgba(185,155,112,${0.08 + i * 0.03})`;
          ctx.fillRect(x, 0, w * 0.06, h);
        }
        // Gold "cut" line sweeping (rhythm)
        ctx.fillStyle = "#B99B70";
        ctx.fillRect(0, h * 0.72, w * p, Math.max(2, h * 0.006));
        ctx.fillStyle = "#302F2B";
        ctx.font = `600 ${Math.round(Math.min(w, h) * 0.055)}px Helvetica, Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(title, w / 2, h * 0.5);
        ctx.fillStyle = "#676659";
        ctx.font = `500 ${Math.round(Math.min(w, h) * 0.04)}px Helvetica, Arial, sans-serif`;
        ctx.fillText(`0:${String(Math.floor(t % sec)).padStart(2, "0")} / 0:${String(sec).padStart(2, "0")}`, w / 2, h * 0.5 + Math.min(w, h) * 0.09);
        ctx.fillStyle = "#A49A89";
        ctx.font = `600 ${Math.round(Math.min(w, h) * 0.032)}px Helvetica, Arial, sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText("SAMPLE · replace with your edit", w * 0.06, h * 0.94);
        if (t < sec) requestAnimationFrame(frame); else resolve();
      }
      frame();
    });
    rec.stop();
    await done;
    c.remove();
    const blob = new Blob(chunks, { type: "video/webm" });
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = "";
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    return btoa(bin);
  }, { ...s, seed: Math.random() * 6 });
  const file = path.join(out, `${s.name}.webm`);
  await fs.writeFile(file, Buffer.from(b64, "base64"));
  console.log(`✓ ${s.name}.webm  ${(Buffer.byteLength(b64, "base64") / 1024).toFixed(0)} KB`);
}
await browser.close();
