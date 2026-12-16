#!/usr/bin/env node
/**
 * Scaffold a new project (Part 11 maintenance):
 *   npm run new:project -- photography "Durga Puja 2026" [category]
 * Writes content/projects/<discipline>/<slug>.ts and registers it in content/projects/index.ts.
 * Nothing is invented: every field you have not confirmed is "[EDIT]".
 */
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
// keep in sync with content/disciplines.ts (validated at build: a wrong category fails the build)
const CATS = {
  "visual-editing": ["reels", "shorts", "cinematic", "long-form", "events", "experiments", "photo-editing"],
  photography: ["portraits", "events", "festivals", "documentary", "cinematic", "personal"],
  engineering: ["technical", "prototype", "experiment"],
  coding: ["web", "software", "apps", "experiments", "personal"],
};
const [discipline, title, category] = process.argv.slice(2);
if (!CATS[discipline] || !title) {
  console.error(`Usage: npm run new:project -- <${Object.keys(CATS).join("|")}> "Project title" [category]`);
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const file = path.join(root, "content/projects", discipline, `${slug}.ts`);
try { await fs.access(file); console.error(`Exists: ${path.relative(root, file)}`); process.exit(1); } catch {}

const cat = category ?? CATS[discipline][0];
await fs.writeFile(file, `import type { ProjectInput } from "../../schema";

/** ${title} — replace every [EDIT] with confirmed facts only. Images: npm run media:images */
const project: ProjectInput = {
  slug: "${slug}",
  title: ${JSON.stringify(title)},
  summary: "[EDIT] One or two sentences: what it is and why it matters.",
  discipline: "${discipline}",
  category: "${cat}", // one of: ${CATS[discipline].join(", ")} (see content/disciplines.ts)
  date: "${new Date().toISOString().slice(0, 10)}",
  role: "[EDIT]",
  status: "completed",
  featured: false,
  order: 100,
  cover: { src: "/images/${discipline}/${slug}-cover.webp", alt: "[EDIT] Describe the image for screen readers", w: 2000, h: 1250 },
  images: [],
  links: [],
  caseStudy: {
    overview: "[EDIT]",
    objective: "[EDIT]",
    process: ["[EDIT]"],
    result: "[EDIT]",
  },
};

export default project;
`);

const indexFile = path.join(root, "content/projects/index.ts");
let idx = await fs.readFile(indexFile, "utf8");
const ident = `${discipline}_${slug}`.replace(/-/g, "_");
idx = idx.replace(/(\nexport const projectInputs)/, `import ${ident} from "./${discipline}/${slug}";\n$1`);
idx = idx.replace(/\n\];\s*$/, `\n  ${ident},\n];\n`);
await fs.writeFile(indexFile, idx);
console.log(`✓ Created ${path.relative(root, file)} and registered it in content/projects/index.ts`);
console.log(`  Add the cover at media-masters/${discipline}/${slug}-cover.jpg, then npm run media:images -- ${discipline}`);
