# Project status

_Last updated: 16 December 2026 · Blueprint v1.0 (20 phases)_

**Structure (16 Dec 2026):** B.Tech engineering student first; three disciplines — 01 Coding Projects, 02 Visual Editing, 03 Photography (the separate Engineering section was removed on request). Instagram and GitHub linked; LinkedIn to be added later.

**[EDIT] markers hidden (17 Dec 2026):** markers stay in the content files (`npm run check:content` lists them) but `lib/edit.ts` strips them from every page, metadata and the CV PDFs. Placeholder timeline entries (confirmed: false) and empty About sections are hidden until real content is added.

**Live:** https://hellosomnath.vercel.app (since 18 Dec 2026; the first address, somnathlow.vercel.app, redirects there) — Vercel project `somnath-portfolio` (team somnath10), deployed with the Vercel CLI from this folder. To update: commit, then `npx vercel@69.2.0 deploy --prod --yes`; the production URL stays the same. `NEXT_PUBLIC_SITE_URL` is set on Vercel (Production). When rebuilding CVs, run `NEXT_PUBLIC_SITE_URL=https://hellosomnath.vercel.app npx next build` first so the PDF footer shows the live link. Contact-form keys (Resend, Turnstile) not yet set, so the form cannot send yet.

**Hero v3 (16 Dec 2026):** dark inset panel; the portrait dissolves into it (mask only). Ribbon removed. Content width 1440px. Discipline cards and editorial band enlarged. Hero crops renamed `portrait-*.webp` so old cached copies (with the light spot) are never served.

**Homepage refresh (16 Dec 2026):** first-visit intro animation (once per browser session, off for reduced motion), hero fills the first screen with a faint grid and a moving ribbon, disciplines shown as three compact cards, tighter section spacing. Light spot removed from the hero background in `scripts/make-site-crops.mjs` (CLEANUPS; background only).

**Summary:** the website is built and passes its checks. Phases 01–17 are complete in code. What remains is your
real content (photos, videos, facts, links) and the decisions in Phases 18–19 (domain, hosting, email keys,
going public), which need your approval and accounts.

| Check (16 Dec 2026) | Result |
|---|---|
| `npm run build` | ✅ 78 static/partial routes, no warnings |
| `npm run typecheck` · `npm run lint` | ✅ clean |
| `npm test` (Vitest) | ✅ 37 / 37 |
| `npm run test:e2e` (Playwright, desktop + mobile, axe WCAG 2.2 AA) | ✅ 69 passed, 3 skipped by design (device-specific) |
| Horizontal overflow at 320 / 390 / 768 / 1024 / 1280 / 1440 / 1920 | ✅ none |
| Local web vitals (Pixel 7 emulation) | ✅ CLS 0 · LCP < 0.2 s on localhost (re-measure on the preview URL) |
| `npm run check:content` | ⚠ placeholders remain by design (see below) |

## Phases
| # | Phase | Status | Notes / deliverables |
|---|---|---|---|
| 01 | Personal brand planning | ✅ structure · ⏳ your input | Positioning, headline, 60-word intro in `content/site.ts`; `docs/content-inventory.csv`; `docs/permissions-log.md`. Needs: real inventory, domain shortlist, social links. |
| 02 | Information architecture | ✅ | `docs/sitemap.md` (pages, slugs, content slots, fixed filter categories) |
| 03 | Visual identity & design system | ✅ | `styles/globals.css` tokens, `docs/brand/tokens.json`, `docs/brand/wordmark.svg`, favicon/apple icon, self-hosted fonts + OFL |
| 04 | High-fidelity UI/UX | ✅ (in code) | Designed directly as responsive components; reviewed at 7 widths |
| 05 | Development environment | ✅ | Next 16 + TS + Tailwind 4, scripts, `.env.example`, `.claude/launch.json` |
| 06 | Structure & reusable components | ✅ | `components/*`, showcase at `/dev/components` (noindex) |
| 07 | Homepage | ✅ | Hero (art-directed portrait), philosophy, disciplines, editorial band, selected work, contact CTA |
| 08 | Video editing portfolio | ✅ | Video wall: one muted autoplay ≥ 60 % visible, accessible controls, data-saver/reduced-motion posters, YouTube/Vimeo facade |
| 09 | Photography portfolio | ✅ | Series, balanced masonry, lightbox (keys, swipe, deep links `#04`), filters shared by URL |
| 10 | Engineering projects | ✅ | Indexed register + technical case-study template (figures, components, challenges) |
| 11 | Coding & GitHub | ✅ | Click-to-load sandboxed previews, screenshot/recording fallbacks, build-time GitHub facts |
| 12 | About & experience | ✅ | Driven by `content/profile.ts`; skills with evidence links, no % bars |
| 13 | CV generation | ✅ | `npm run build:cv` → creative + technical A4 PDFs (selectable text, 1 page each); samples never listed |
| 14 | Contact & social | ✅ code · ⏳ keys | Validated form, honeypot, fill-time, rate limit, Turnstile, Resend email. Needs `EMAIL_API_KEY` etc. in production |
| 15 | Responsive | ✅ | 320–1920 px, no horizontal scroll; mobile menu bug found and fixed |
| 16 | Performance & SEO | ✅ local · ⏳ live | Metadata per page, OG images, JSON-LD, sitemap/robots, CSP report-only. Run Lighthouse on the preview URL |
| 17 | Testing & bug fixing | ✅ automated · ⏳ manual | `docs/TEST-PLAN.md` (4 bugs found and fixed). Manual: Safari/Firefox/real phones, screen reader, fresh-eyes review |
| 18 | Domain & hosting | ⏸ needs approval | `docs/DEPLOYMENT.md` — buying a domain, Vercel project, DNS, SPF/DKIM/DMARC |
| 19 | Production launch | ⏸ needs approval | `docs/LAUNCH-CHECKLIST.md` (partly pre-ticked from local verification) |
| 20 | Maintenance | ✅ docs | `docs/MAINTENANCE.md`, `CHANGELOG.md`, `new:project` / `check:content` scripts |

## What I need from you
1. **Photographs:** ✅ hero portrait added (16 Dec 2026, `npm run media:crops`). Still needed in `media-masters/amar-chobi/`: `about.jpg`, `profile.jpg`, `band.jpg` (wide scene). Credit line for the hero photographer: [EDIT].
2. **Real content:** full name, email, phone (optional), Instagram / GitHub / LinkedIn URLs, education, dates of your ISKCON Durgapur role
   and its exact wording, the tools you actually use (DaVinci Resolve is marked "confirm"), achievements.
3. **Real projects** to replace the 21 Sample Projects (3–4 flagships per discipline), with written permission for ISKCON work.
4. **Decisions for launch:** domain name, hosting account (Vercel suggested), email provider (Resend wired in), Cloudflare Turnstile keys.

## Known limitations
- Rate limiting is in-memory per server instance (fine for a portfolio; swap for Redis if abused).
- Unknown project slugs render the 404 page with `noindex` but status 200 (Next 16 streaming behaviour); unknown top-level paths return 404.
- Gold section numerals are decorative and excluded from the contrast check by design (Part 02).
- CV footer shows `localhost:3000` until `NEXT_PUBLIC_SITE_URL` is set and the PDFs are rebuilt.
- Nothing is committed to git yet.

## 2026-12-18 — 19 more coding projects
- Published 19 of the owner's projects as public GitHub repos (itzSomnath/*) with READMEs, descriptions, topics and GitHub Pages demos (Binary Tree is source only).
- Added all 19 to the site (content/projects/coding/*.ts), with live-page covers, iframe previews and credits for tutorials they follow. The three coding sample placeholders were removed.
- Dates are when each project's files were last edited.
- The CV now lists featured projects only (max 6), so the Technical CV stays one page.
- Velora Visuals published on 18 Dec at the owner's request (testimonials confirmed real; booking form points to Instagram until its Apps Script backend is connected).

## 2026-12-18 — Real video work on Visual Editing

- 14 real videos replace the 8 visual-editing samples: 6 on YouTube (pre-wedding film, Durga Puja opening, Cyber Crime podcast, 3 Shorts) and 8 Instagram reels. Credits as given by the owner; permission confirmed in chat and logged in `docs/permissions-log.md` (names of the people who agreed still `[EDIT]`).
- The Unheard credits colour to Sumo Som (from the post), so it is not presented as Somnath's grade.
- New `components/media/EmbedPlayer.tsx`: poster first; the shared VideoManager mounts a muted, looping youtube-nocookie preview only for the one video ≥ 60 % in view and removes it when another takes over; tap for sound. Reduced motion / Save-Data / 2G–3G get the poster only. Instagram tiles link out (posters self-hosted).
- Home Selected work: the Vijay & Saniya pre-wedding film, plus the Traditional Bridal Look and Maternity reels, picked for storyline and colour from covers, frames and captions (the videos themselves were not watched).
- Checks: tsc, eslint, vitest 37/37, Playwright 67 passed / 3 skipped (homepage video test rewritten for YouTube), build 123 pages, both CVs 1 page.

### 2026-12-18 (later) — Trailers and spiritual priority

- The 8 Instagram videos now play in place as 10-second muted trailers (5 × 2 s cuts across each video, H.264, 0.5–1.1 MB each, `public/videos/visual-editing/`); they load only near the viewport, one at a time, and the full video stays on Instagram. ffmpeg installed via Homebrew for this.
- Five of the Instagram posts are horizontal films: shown 16:9 with posters made from the Instagram cover over a blurred copy of itself.
- The Maternity and Traditional Bridal covers now use the owner's own YouTube thumbnails (centre of maxresdefault), not YouTube's auto frame.
- New "Spiritual" category. Home: Vijay & Saniya film + Keshav × Ankana and Agomoni reels, then 4 spiritual film trailers. Visual Editing page: featured film, "Films & trailers" (spiritual first), then reels.
- Permissions log lists the granting company/person only.
- Homepage video e2e test now checks "one muted preview at a time" for any player type. Playwright 69 passed / 3 skipped.

### 2026-12-18 (later) — "Visual Editing" renamed to "Edit"

- Discipline title/short title is now "Edit" (nav, Work hub, home, breadcrumbs, CV); the URL stays `/work/visual-editing` so existing links keep working. The home card artwork still has "Visual Editing" drawn into the image itself.
- The Edit page now uses the Coding page's card list: preview left (16:10; vertical reels centred on a blurred cover), category · format · year, title, summary, credit chips, full-video link and "Credits & details". One muted preview plays at a time.

## 2026-12-18 — Edited photo series on the Edit page

- Four new **Photo editing** projects on `/work/visual-editing`, picked from the owner's `Passion/Edit` folders (59 frames, resized to 2560 px webp, metadata stripped):
  - **Durga Puja — From Clay to Pandal** (31) and **Kolkata — Ghats, Lanes and Lights** (17) — both from the *Durgapuja* folder; credit "Photo click by Gopal Das" (links to instagram.com/yourr.gopal_) and "Edited by Somnath".
  - **Rash Purnima — Radha Krishna in Silver** (9) and **Ayodhya — Darshan** (2) — shot and edited by Somnath (owner confirmed).
- Every photo has its own caption and alt text written from what is visible. Dates come from the camera metadata.
- Credits can now carry a link (`credits[].href`); the case study shows the gallery as "The photos"; the Edit list shows "N photos".
- Permissions log updated.

## 2026-12-18 — Four sections: Coding · Visual Edit · Photo Edit · Photography

- New discipline **03 Photo Edit** (`/work/photo-editing`): photos shot by others, edited by Somnath — Durga Puja and Kolkata series (Gopal Das credited and linked).
- **04 Photography** now holds only photos Somnath shot and edited: Rash Purnima and Ayodhya. The six sample photography projects were removed.
- **02 Visual Edit** (was "Edit") holds video editing only; the photo-editing category was removed from it.
- The old `/work/visual-editing/photo-*` URLs redirect (308) to the new pages.
- Home, header, hero, 404 and Work hub now show four disciplines; Photo Edit card uses a plain Durga Puja crop until a designed card exists.
- Skill evidence links on About that pointed at deleted sample projects now point at real work.
- Follow-up (same day): the Photo Edit and Photography pages now show every photo in ONE gallery — no featured banner, filters or series list. Credits are shown once above the gallery.

## 2026-12-27 — Traffic

- Two new coding projects (AI Video Automation, Seva Setu) with "How it works" diagrams.
- The site was prepared for many visitors: see docs/TRAFFIC.md for the numbers, the plan limits and the prepared second address.
