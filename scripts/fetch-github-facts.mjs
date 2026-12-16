#!/usr/bin/env node
/**
 * Build-time GitHub facts (Part 10). Reads every `repo: "owner/name"` in content/projects/*.ts
 * and writes language / last push / stars to content/generated/github-facts.json.
 * Token: GITHUB_READONLY_TOKEN (fine-grained, public-repo read only) from .env.local or CI env.
 * It is used ONLY here, at build time — never in the client bundle. Without a token the
 * public API is used (60 requests/hour), which is plenty for a portfolio.
 */
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "content/projects");
const outFile = path.join(root, "content/generated/github-facts.json");

try {
  const env = await fs.readFile(path.join(root, ".env.local"), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*GITHUB_READONLY_TOKEN\s*=\s*"?([^"\n]*)"?/);
    if (m && !process.env.GITHUB_READONLY_TOKEN) process.env.GITHUB_READONLY_TOKEN = m[1];
  }
} catch {}

const repos = new Set();
for (const f of await fs.readdir(dir, { recursive: true })) {
  if (!f.endsWith(".ts")) continue;
  const src = await fs.readFile(path.join(dir, f), "utf8");
  for (const m of src.replace(/^\s*\/\/.*$/gm, "").matchAll(/repo:\s*["']([\w.-]+\/[\w.-]+)["']/g)) repos.add(m[1]);
}
if (!repos.size) { console.log("No `repo:` fields in content/projects — nothing to fetch."); process.exit(0); }

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" };
if (process.env.GITHUB_READONLY_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_READONLY_TOKEN}`;

const prev = JSON.parse(await fs.readFile(outFile, "utf8").catch(() => "{}"));
const out = {};
for (const repo of repos) {
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}`, { headers });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    out[repo] = { language: j.language, pushedAt: j.pushed_at, stars: j.stargazers_count, description: j.description, htmlUrl: j.html_url };
    console.log(`✓ ${repo}`);
  } catch (e) {
    console.warn(`! ${repo}: ${e.message} — keeping previous facts`);
    if (prev[repo]) out[repo] = prev[repo];
  }
}
await fs.writeFile(outFile, JSON.stringify(out, null, 2) + "\n");
