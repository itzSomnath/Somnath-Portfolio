#!/usr/bin/env node
/**
 * Keeps the newest videos of the channel "Aisa Kyun Bhai?" on the AI Video Automation page.
 *
 *   npm run sync:videos              update the files in this checkout, nothing else
 *   … sync-videos.mjs --publish      also commit, push and deploy. Only in the separate copy that
 *                                    scripts/sync-videos-install.sh makes, never in the working folder
 *
 * Source: the channel's own records on this Mac (read only). A video is added only when those records say
 * "public" AND YouTube shows it to everybody, so nothing scheduled can slip out. Shown: the newest 8 short
 * and 2 long videos; older ones make room. Written: content/generated/ai-videos.json, its covers and their
 * blur previews.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SHORTS = 8, LONGS = 2;
const SITE = "https://hellosomnath.vercel.app/work/coding/ai-video-automation";
const CHANNEL = "https://www.youtube.com/@aisakyunbhai.official";
const YOUTUBE = /^https:\/\/www\.youtube\.com\/(?:shorts\/|watch\?v=)([\w-]{11})$/;
const INSTAGRAM = /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/$/;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const studio = process.env.AI_VIDEO_DIR ?? path.join(os.homedir(), "Bussiness_04 (AI Video)");
const listFile = path.join(root, "content/generated/ai-videos.json");
const blurFile = path.join(root, "content/generated/blur.json");
const coverUrl = "/images/coding/aisa-kyun-bhai/";
const coverDir = path.join(root, "public", coverUrl);
const MARK = "portfolio-video-sync";

const say = (...m) => console.log(new Date().toLocaleString("sv-SE"), ...m);
const readJson = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const writeIfChanged = (f, text) => { if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== text) fs.writeFileSync(f, text); };

/** Newest record of every video and platform, newest video first */
function published() {
  const last = new Map();
  for (const line of fs.readFileSync(path.join(studio, "system/publish/data/posts.jsonl"), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const r = JSON.parse(line);
    last.set(`${r.ep} ${r.platform}`, r);
  }
  return [...last.values()]
    .filter((r) => r.platform === "youtube" && r.step === "public" && YOUTUBE.test(r.link) && /^(ep|long)\d+$/.test(r.ep))
    .map((r) => {
      const ig = last.get(`${r.ep} instagram`);
      return { ep: r.ep, at: r.time, youtube: r.link, instagram: ig?.step === "public" && INSTAGRAM.test(ig.link) ? ig.link : null };
    })
    .sort((a, b) => b.at.localeCompare(a.at));
}

/** True: everybody can watch it. False: private, scheduled or deleted. Anything unclear is an error, so that nothing changes. */
async function isPublic(link) {
  const id = YOUTUBE.exec(link)[1];
  const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`, { signal: AbortSignal.timeout(20_000) });
  if ([401, 403, 404].includes(r.status)) return false;
  if (!r.ok) throw new Error(`YouTube answered ${r.status} for ${id}; trying again at the next run`);
  return (await r.json()).author_url === CHANNEL;
}

/** Short videos carry their question; long ones the first part of their YouTube title, before any emoji or "|" */
function titleOf(ep) {
  const post = readJson(path.join(studio, "episodes", ep, "post.json"));
  const text = ep.startsWith("long") ? post.youtube.title.split(/[|\p{Extended_Pictographic}]/u)[0] : post.about.question;
  const title = String(text ?? "").replace(/\bBAN\b/g, "ban").replace(/\s+/g, " ").trim();
  if (title.length < 5 || title.length > 110) throw new Error(`${ep}: no usable title`);
  return title;
}

async function update() {
  const sharp = (await import("sharp")).default;
  const blur = readJson(blurFile), posts = [];
  const room = { ep: SHORTS, long: LONGS };
  fs.mkdirSync(coverDir, { recursive: true });
  for (const v of published()) {
    const kind = v.ep.startsWith("long") ? "long" : "ep";
    if (!room[kind] || !(await isPublic(v.youtube))) continue;
    const src = coverUrl + v.ep + ".webp", file = path.join(coverDir, v.ep + ".webp");
    const original = path.join(studio, "episodes", v.ep, "out", v.ep + "_cover.jpg");
    if (!fs.existsSync(file)) {
      if (!fs.existsSync(original)) { say(`${v.ep}: no cover, left out`); continue; }
      await sharp(original).resize(kind === "long" ? 1280 : 720).webp({ quality: 82 }).toFile(file);
    }
    blur[src] ??= "data:image/webp;base64," + (await sharp(file).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64");
    const { width, height } = await sharp(file).metadata();
    const links = [{ kind: "youtube", href: v.youtube }, ...(v.instagram ? [{ kind: "instagram", href: v.instagram }] : [])];
    posts.push({ title: titleOf(v.ep), lang: "hi-Latn", cover: { src, alt: "", w: width, h: height }, links });
    room[kind]--;
  }
  if (!posts.length) throw new Error("No public video found; the list stays as it is");
  const used = new Set(posts.map((p) => p.cover.src));
  for (const f of fs.readdirSync(coverDir)) if (/^(ep|long)\d+\.webp$/.test(f) && !used.has(coverUrl + f)) fs.rmSync(path.join(coverDir, f));
  for (const k of Object.keys(blur)) if (k.startsWith(coverUrl) && !used.has(k)) delete blur[k];
  writeIfChanged(listFile, JSON.stringify(posts, null, 2) + "\n");
  writeIfChanged(blurFile, JSON.stringify(blur) + "\n");
  return posts;
}

const run = (cmd, ...args) => execFileSync(cmd, args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 20 * 60_000, maxBuffer: 1 << 26 }).trim();

/** True when the live page links every one of these videos */
async function isLive(posts) {
  const r = await fetch(`${SITE}?check=${Date.now()}`, { signal: AbortSignal.timeout(30_000) });
  const html = r.ok ? await r.text() : "";
  return posts.every((p) => p.links.every((l) => html.includes(l.href)));
}

async function publish() {
  if (!fs.existsSync(path.join(root, ".git", MARK))) throw new Error("--publish works only in the separate copy (scripts/sync-videos-install.sh)");
  // This copy belongs to this script alone: always start from what is on GitHub
  const self = fileURLToPath(import.meta.url), before = fs.readFileSync(self, "utf8");
  run("git", "fetch", "-q", "origin", "main");
  run("git", "reset", "-q", "--hard", "origin/main");
  if (fs.readFileSync(self, "utf8") !== before && !process.env.SYNC_RESTARTED) {
    say("this program was updated, starting the new version");
    return void execFileSync(process.execPath, [self, "--publish"], { stdio: "inherit", env: { ...process.env, SYNC_RESTARTED: "1" } });
  }
  run("git", "clean", "-fdq", "public/images", "content");
  const lock = createHash("sha256").update(fs.readFileSync(path.join(root, "package-lock.json"))).digest("hex"), lockFile = path.join(root, ".git", MARK);
  if (fs.readFileSync(lockFile, "utf8") !== lock) { run("npm", "ci", "--no-audit", "--no-fund"); fs.writeFileSync(lockFile, lock); }

  const posts = await update();
  const mine = ["content/generated/ai-videos.json", "content/generated/blur.json", "public" + coverUrl];
  if (run("git", "status", "--porcelain")) {
    run("npx", "next", "typegen"); // route types, missing in a fresh copy
    run("npx", "tsc", "--noEmit");
    run("npx", "vitest", "run");
    run("git", "add", "-A", "--", ...mine);
    run("git", "commit", "-q", "-m", `Show the newest Aisa Kyun Bhai videos\n\n${posts.map((p) => "- " + p.title).join("\n")}\n\nMade by scripts/sync-videos.mjs`);
    run("git", "push", "-q", "origin", "HEAD:main");
    say("pushed", run("git", "log", "--oneline", "-1"));
  }
  if (await isLive(posts)) return say("nothing to do, the page shows the newest", posts.length, "videos");
  run("npx", "--yes", "vercel@69.2.0", "deploy", "--prod", "--yes");
  for (let i = 0; i < 6; i++) {
    if (await isLive(posts)) return say("live:", posts.map((p) => p.title).join(" · "));
    await new Promise((r) => setTimeout(r, 10_000));
  }
  throw new Error("Deployed, but the live page does not show the new videos");
}

(async () => {
  if (!process.argv.includes("--publish")) return say((await update()).length, "videos in the list");
  const failed = path.join(root, ".git", MARK + "-failed");
  try {
    await publish();
    fs.rmSync(failed, { force: true });
  } catch (e) {
    // One failure is usually just no internet; the next run catches up. Two in a row need a look.
    if (fs.existsSync(failed)) {
      try { execFileSync("osascript", ["-e", 'display notification "New videos could not be added twice in a row. Ask Claude to look at it." with title "Portfolio"']); } catch { /* no screen */ }
    } else if (fs.existsSync(path.join(root, ".git", MARK))) fs.writeFileSync(failed, "");
    throw e;
  }
})().catch((e) => {
  say("FAILED", e.message.split("\n")[0], [e.stdout, e.stderr].filter(Boolean).join("\n").slice(-1500));
  process.exitCode = 1;
});
