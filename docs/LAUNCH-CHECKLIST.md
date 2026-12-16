# Final launch checklist (Part 21, page 67)

Tick on the **live site**, not from memory. ✅ = verified on the local production build (16 Dec 2026); ☐ = still to do.

## Content
- ☐ No `[EDIT]` left (`npm run check:content -- --strict`)
- ☐ Sample Project labels removed or intentional
- ☐ All facts, dates and credits verified
- ☐ Permissions confirmed for every person and event shown (docs/permissions-log.md)
- ☐ Names, spellings and links proofread
- ✅ Alt text on every informative image (enforced by schema + e2e)

## Design & UX
- ✅ Cream and white only; no dark sections
- ✅ Fonts and tokens match Part 02 (docs/brand/tokens.json)
- ☐ Hero crops correct on 4 breakpoints — needs the real photographs
- ✅ Hover, focus and active states present
- ✅ 404 page designed
- ✅ Favicon and wordmark correct

## Function
- ✅ Navigation and mobile menu work
- ✅ Video: muted autoplay, one at a time, controls
- ✅ Lightbox keyboard and swipe
- ✅ Filters work and share by URL
- ☐ Contact form **sends** (states verified; real sending needs `EMAIL_API_KEY`)
- ✅ CV downloads open correctly (regenerate with the production URL)

## Performance
- ☐ Lighthouse mobile reviewed on all key pages (run on the preview URL)
- ✅ CLS 0 and fast LCP locally; ☐ INP on real devices
- ✅ Images and posters right-sized (next/image ladder, `sizes` per layout)
- ✅ No unused heavy libraries
- ✅ Fonts self-hosted and subset (latin woff2)

## SEO & sharing
- ✅ Titles and descriptions unique
- ✅ Open Graph images generated (☐ preview them with a card validator once live)
- ☐ Sitemap and robots live; noindex off
- ☐ Structured data validated (Rich Results Test)
- ☐ Canonical domain and redirects set

## Security & privacy
- ☐ HTTPS active · ✅ security headers configured
- ✅ No secrets in client bundle or repo
- ✅ Privacy notice published
- ☐ 2FA on GitHub, host, registrar, email
- ☐ Backups verified (repo + media masters in two places)

## Operations
- ☐ Analytics receiving data (optional) · ☐ uptime monitor active · ☐ rollback tested
- ✅ MAINTENANCE.md written · ☐ domain renewal date recorded

## Accessibility
- ✅ Keyboard-only pass (automated for menus, lightbox, form) · ☐ manual screen-reader pass
- ☐ Zoom 200 % · ✅ reduced motion respected · ✅ contrast verified (axe, WCAG 2.2 AA)
