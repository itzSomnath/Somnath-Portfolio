# Test plan (Phase 17)

## Automated — run before every merge
| Command | What it covers |
|---|---|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint (Next core-web-vitals, jsx-a11y, React hooks) |
| `npm test` | 37 unit tests: form schema, HTML escaping, rate limit, contact API (honeypot, fill time, size, JSON, 429, 405), video-wall logic, content validation, gallery balancing, SEO trimming |
| `npm run build && npm run test:e2e` | 72 Playwright tests on desktop (1440) and mobile (Pixel 7): every route 200 with one h1, title, canonical, description, no console errors, images have alt; axe WCAG 2.2 AA on 6 key pages; skip link; Work menu keys; mobile menu focus trap/Escape/close on navigation; photo filters + hash; lightbox keys + focus return; contact validation, `?type=` preselect, success and failure states; video: one muted autoplay, none with reduced motion; CV links; 404 + noindex; robots/sitemap/OG; security headers |
| `npm run check:content -- --strict` | Fails while any `[EDIT]`, Sample Project or missing CV PDF remains (launch gate) |
| `BASE_URL=https://<preview>.vercel.app npm run test:e2e` | Same suite against a deployment |

Last run: 16 Dec 2026 — all passing (unit 37/37, e2e 69 passed + 3 skipped by design per device).

## Manual matrix (tick on the live preview)
| | Chrome | Safari (macOS) | Firefox | Edge | iOS Safari | Android Chrome |
|---|---|---|---|---|---|---|
| Home, Work ×4, one case study per discipline | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| About, Experience, Resume (PDF opens), Contact (form sends), Privacy, 404 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

- Widths: 320 · 390 · 768 · 1024 · 1280 · 1440 · 1920 — no horizontal scroll (automated check passed 16 Dec 2026).
- Keyboard-only pass; one screen-reader pass (VoiceOver + NVDA); zoom 200 %; reduced motion; Save-Data.
- Slow 3G + offline: form shows the offline message and keeps the text; video posters remain.
- Proofread all copy, captions and alt text; two fresh-eyes reviewers watched silently.

## Known behaviour (not bugs)
- Unknown `/work/<discipline>/<slug>` URLs render the 404 page with `noindex` but HTTP 200 — Next 16 sends the
  prerendered shell before the not-found check (documented in `next/dist/docs/.../loading.md#status-codes`).
  Fully unknown paths return a real 404.
- Gold section numerals (#B99B70) are decorative and `aria-hidden`; they are excluded from the axe contrast check.

## Bug list
| # | Severity | Found | Description | Status |
|---|---|---|---|---|
| 1 | 2 | 16 Dec | Mobile menu sheet collapsed to 0 px (header `backdrop-filter` became the fixed sheet's containing block) | fixed |
| 2 | 3 | 16 Dec | Reels section outside the page container on mobile → 20 px horizontal scroll | fixed |
| 3 | 3 | 16 Dec | Small gold numerals and dimmed placeholder links below AA contrast | fixed |
| 4 | 3 | 16 Dec | Two identical "Download PDF" link names; embedded CV added a second h1 on /resume | fixed |
