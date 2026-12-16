# SOMNATH — Creative & Technical Portfolio

*Where Creativity Meets Technology.* One website for a B.Tech engineering student's coding projects, video editing and photography,
built from **SOMNATH_Website_Blueprint_v1.0.pdf**.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Zod ·
Playwright · Vitest. Content lives in typed, validated files — no database, no CMS.

## Quick start
```bash
npm install
cp .env.example .env.local     # optional locally: the contact form logs instead of sending
npm run dev                    # http://localhost:3000
```

## Scripts
| Command | Does |
|---|---|
| `npm run dev` / `build` / `start` | Develop / production build / serve the build |
| `npm run typecheck` · `lint` · `test` · `test:e2e` | Checks (see docs/TEST-PLAN.md) |
| `npm run build:cv` | Prints `/cv/print/*` to `public/cv/somnath-cv-{creative,technical}.pdf` |
| `npm run media:images [-- folder]` | Optimise originals from `media-masters/` (strips EXIF/GPS) |
| `npm run media:placeholders` · `media:videos` · `media:icons` | Regenerate sample frames, sample loops, favicons |
| `npm run github:facts` | Fetch repo language / last push / stars for coding projects (build time) |
| `npm run new:project -- <discipline> "Title" [category]` | Scaffold and register a project file |
| `npm run check:content [-- --strict]` | List every `[EDIT]`, Sample Project and missing PDF |

## Where things are
```
app/(site)/            pages (home, work, about, experience, resume, contact, privacy, dev/components)
app/api/contact/       the only server endpoint
app/cv/print/          print layout used for the PDFs
components/            ui · layout · media (video, gallery, lightbox) · project · sections · portfolio · cv · contact
content/               site.ts, profile.ts, cv.ts, disciplines.ts, projects/<discipline>/<slug>.ts, schema.ts
lib/                   projects, seo, json-ld, video logic, validators, rate limit, email, turnstile, og
styles/                globals.css (design tokens), print.css
scripts/               media, CV, GitHub facts, content checks
docs/                  brand, sitemap, pipelines, security, tests, deployment, launch checklist, maintenance
```

## Editing content
- Text and links: `content/site.ts`, `content/profile.ts`, `content/cv.ts`. Anything shown as **[EDIT]** is a placeholder
  you must replace with a confirmed fact (or delete). Empty links render as plain text until filled.
- Projects: one file each. `sample: true` shows a "Sample Project" badge, keeps it out of the CV, sitemap and search.
- The build validates every project (schema, categories, unique slugs) and fails loudly if something is wrong.

## Content integrity
Only confirmed facts appear as real content. No invented clients, awards, metrics or specifications; no percentage
skill bars; your face is never altered or AI-generated; permissions for ISKCON Durgapur work are logged in
`docs/permissions-log.md` before anything is published.

Status and next steps: **PROJECT_STATUS.md**.
