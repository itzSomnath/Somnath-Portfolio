#!/usr/bin/env node
/**
 * Brings reels from the owner's Instagram account to the Visual Edit page (docs/INSTAGRAM-REELS.md).
 *
 *   node scripts/reels.mjs list                       reels on the account that are not on the site yet
 *   node scripts/reels.mjs fetch <id> <file.mp4>      save one of the owner's own reels (when the export is not on the Mac)
 *   node scripts/reels.mjs media <file> <slug> <sec>  10 s muted trailer + cover (frame at <sec>) + blur preview
 *
 * `list` ends with code 0 and "Nothing new", or 0 and the new ones, or 1 when Instagram could not be read.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ACCOUNT = "_.itz.somnath._";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [cmd, ...args] = process.argv.slice(2);

async function browser(job) {
  const { chromium } = await import("@playwright/test");
  const b = await chromium.launch({ channel: "chrome" });
  try { return await job(await b.newPage({ viewport: { width: 1200, height: 1600 }, locale: "en-GB" })); } finally { await b.close(); }
}

/** Ids already used by a project, and ids the owner does not want on the site */
function known() {
  const dir = path.join(root, "content/projects/visual-editing");
  const used = fs.readdirSync(dir).flatMap((f) => [...fs.readFileSync(path.join(dir, f), "utf8").matchAll(/instagramId: "([\w-]+)"/g)].map((m) => m[1]));
  return new Set([...used, ...JSON.parse(fs.readFileSync(path.join(root, "scripts/reels-skip.json"), "utf8"))]);
}

const commands = {
  async list() {
    const have = known();
    await browser(async (p) => {
      await p.goto(`https://www.instagram.com/${ACCOUNT}/reels/`, { waitUntil: "domcontentloaded", timeout: 60_000 });
      await p.waitForSelector('a[href*="/reel/"]', { timeout: 30_000 });
      await p.waitForTimeout(1500);
      const ids = [...new Set(await p.$$eval(`a[href*="/reel/"]`, (a) => a.map((x) => x.getAttribute("href").match(/\/reel\/([\w-]+)/)?.[1])))].filter(Boolean);
      const fresh = ids.filter((id) => !have.has(id));
      console.log(`${ids.length} reels seen, ${fresh.length} not on the site`);
      if (!fresh.length) return console.log("Nothing new");
      for (const id of fresh) {
        await p.goto(`https://www.instagram.com/${ACCOUNT}/reel/${id}/`, { waitUntil: "domcontentloaded", timeout: 60_000 });
        await p.waitForSelector("video", { timeout: 20_000, state: "attached" }).catch(() => {});
        await p.waitForTimeout(1500);
        console.log(JSON.stringify(await p.evaluate((reel) => {
          const v = document.querySelector("video");
          return {
            id: reel, url: `https://www.instagram.com/p/${reel}/`, posted: document.querySelector("time")?.dateTime ?? null,
            seconds: v?.duration || null, size: v ? `${v.videoWidth}x${v.videoHeight}` : null,
            caption: document.querySelector('meta[property="og:title"]')?.content ?? null,
          };
        }, id), null, 2));
      }
    });
  },

  async fetch(id, file) {
    if (!/^[\w-]+$/.test(id ?? "") || !file) throw new Error("Use: fetch <id> <file.mp4>");
    await browser(async (p) => {
      await p.goto(`https://www.instagram.com/p/${id}/embed/`, { waitUntil: "networkidle", timeout: 60_000 }).catch(() => {});
      const src = await p.evaluate(() => document.querySelector("video")?.src ?? "");
      if (!src.startsWith("https://")) throw new Error("Instagram did not give the video file; look for the export on the Mac");
      fs.writeFileSync(file, Buffer.from(await (await fetch(src)).arrayBuffer()));
      console.log("saved", file);
    });
  },

  async media(file, slug, at) {
    if (!file || !/^[a-z0-9-]+$/.test(slug ?? "") || !(Number(at) >= 0)) throw new Error("Use: media <file> <slug> <second of the cover>");
    const info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", file], { encoding: "utf8" }));
    const { width, height } = info.streams[0], length = Number(info.format.duration), wide = width > height;
    const size = wide ? "960:540" : "540:960", parts = 5, each = 2, from = length * 0.08, to = length * 0.9 - each;
    if (length < 14) throw new Error("Shorter than 14 s: make the trailer by hand");
    // Five cuts of 2 s spread over the whole reel
    const cuts = Array.from({ length: parts }, (_, i) => `[0:v]trim=start=${(from + ((to - from) * i) / (parts - 1)).toFixed(2)}:duration=${each},setpts=PTS-STARTPTS,scale=${size}:force_original_aspect_ratio=increase,crop=${size},fps=30[v${i}]`);
    const graph = `${cuts.join(";")};${cuts.map((_, i) => `[v${i}]`).join("")}concat=n=${parts}:v=1:a=0,format=yuv420p[out]`;
    const video = path.join(root, "public/videos/visual-editing", `${slug}-trailer.mp4`);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", file, "-filter_complex", graph, "-map", "[out]", "-an", "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "27", "-movflags", "+faststart", video]);

    const sharp = (await import("sharp")).default, src = `/images/visual-editing/${slug}.webp`, image = path.join(root, "public", src);
    const frame = execFileSync("ffmpeg", ["-v", "error", "-ss", String(at), "-i", file, "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"], { maxBuffer: 1 << 27 });
    const [w, h] = wide ? [1280, 720] : [720, 1280];
    await sharp(frame).resize(w, h, { fit: "cover" }).webp({ quality: 84 }).toFile(image);
    const blurFile = path.join(root, "content/generated/blur.json"), blur = JSON.parse(fs.readFileSync(blurFile, "utf8"));
    blur[src] = "data:image/webp;base64," + (await sharp(image).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64");
    fs.writeFileSync(blurFile, JSON.stringify(blur) + "\n");
    console.log(`${slug}: trailer ${Math.round(fs.statSync(video).size / 1024)} kB, cover ${w}x${h}`);
  },
};

if (!Object.hasOwn(commands, cmd ?? "")) { console.error("Use: list | fetch | media"); process.exitCode = 1; }
else await commands[cmd](...args).catch((e) => { console.error("FAILED", e.message.split("\n")[0]); process.exitCode = 1; });
