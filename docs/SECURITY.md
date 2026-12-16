# Security & privacy (Part 19)

- **Secrets** live only in `.env.local` (git-ignored) and the host's environment settings. `.env.example` lists names only.
  Nothing secret uses the `NEXT_PUBLIC_` prefix. `GITHUB_READONLY_TOKEN` is used by a build script only.
  `lib/email.ts` and `lib/turnstile.ts` import `server-only`, so they can never be bundled for the browser.
- **Headers** (`next.config.ts`): HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a **Content-Security-Policy in
  report-only** mode. After launch, watch the browser console for violations for a week, then rename the header
  to `Content-Security-Policy` to enforce it. Preview deployments send `X-Robots-Tag: noindex`.
- **Contact endpoint** `/api/contact`: JSON only, 10 KB body limit, per-IP rate limit (5 per 10 min — in-memory,
  per instance; swap `lib/rate-limit.ts` for Upstash Redis if abuse appears), one Zod schema shared with the form,
  honeypot field, 3-second minimum fill time, Cloudflare Turnstile (when keys are set), user input HTML-escaped
  before it reaches the email, generic errors that never echo input, `Cache-Control: no-store`.
  In production without `EMAIL_API_KEY` the endpoint answers 503 with a "please email me directly" message.
- **Embeds**: live demos run in a sandboxed iframe (`allow-scripts allow-forms allow-popups`, no same-origin),
  loaded only on click. `/demos/*` may be framed by this site only.
- **Privacy**: no cookies, no tracking by default. Optional Cloudflare Web Analytics is cookieless. Uploaded
  images have all EXIF/GPS stripped by the image pipeline.
- **Accounts**: enable 2FA on GitHub, Vercel, the registrar and the email provider. Rotate keys every six months.
