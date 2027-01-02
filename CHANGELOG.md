# Changelog

## 2027-01-02 — Four new reels on the Visual Edit page

- I'm an Editor, One Dot, Heartbeat and Visual Storytelling from the owner's Instagram account, as 10-second muted trailers like the earlier ones.
- `scripts/reels.mjs` finds reels that are not on the site yet and makes the trailer and cover (docs/INSTAGRAM-REELS.md).

## 2026-12-27 — Ready for many visitors

- A full visit to the home page needs 46 requests instead of 89. Pictures are made in every size at build time, linked pages load
  only on intent, videos load only when they play, and share images are drawn once. Details and limits: docs/TRAFFIC.md.
- Build with `npm run build` from now on.

## [Unreleased] — 2026-12-16
- Complete site per Blueprint v1.0: home, work index, four discipline portfolios, case-study template,
  about, experience, resume (two generated PDFs), contact form with spam protection, privacy, 404.
- Design system (tokens, type scale, components), component library at `/dev/components`.
- Video wall (one muted autoplay at a time, accessible controls), photo gallery + lightbox, sandboxed demo previews.
- SEO: metadata, canonical URLs, generated Open Graph images, JSON-LD, sitemap, robots.
- Security headers, CSP (report-only), rate-limited contact endpoint.
- 37 unit tests and 72 Playwright end-to-end checks incl. axe accessibility.
- All projects except "This Portfolio Website" are labelled Sample Projects awaiting real work.
