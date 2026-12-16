# Domain, hosting and launch (Phases 18–19)

> These steps involve buying a domain, creating accounts and publishing — they are **yours to approve and perform**.
> Nothing here has been done yet. Re-verify prices and free-tier limits before paying.

## 1. GitHub
1. Create a private repository and push `main` (`git remote add origin …`, `git push -u origin main`).
2. Protect `main`: changes arrive by pull request; enable Dependabot alerts + version updates.

## 2. Vercel
1. Import the repository (framework auto-detected; build `npm run build`, Node ≥ 20.9).
2. Environment variables (Settings → Environment Variables). Production uses live keys, Preview uses test keys:

| Name | Scope | Public? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production: `https://<your-domain>` · Preview: leave empty | yes |
| `EMAIL_API_KEY` | Production (+ Preview with a test key if you want previews to send) | **no** |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Production, Preview | no |
| `TURNSTILE_SECRET_KEY` / `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Production, Preview (Cloudflare test keys) | secret no / site key yes |
| `GITHUB_READONLY_TOKEN` | Build only (optional) | **no** |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Production (optional) | yes |

Previews automatically send `X-Robots-Tag: noindex` and serve a disallow-all robots.txt.

## 3. Domain (registrar of your choice)
1. Buy the domain; enable transfer lock, WHOIS privacy and 2FA. Record the renewal date in MAINTENANCE.md.
2. In Vercel → Domains add the apex and `www`; pick one as canonical and redirect the other.
3. Create the DNS records Vercel shows (apex `A`, `www` `CNAME`). Check with `dig +short <domain>`.

## 4. Email (Resend or similar)
1. Add the domain in the email provider; publish its **SPF**, **DKIM** records and a **DMARC** record
   (start with `v=DMARC1; p=none; rua=mailto:<you>`).
2. Set `CONTACT_FROM_EMAIL="Somnath <hello@<domain>>"`; send a test enquiry from the live form.

## 5. Before switching indexing on
- `npm run check:content -- --strict` passes (no `[EDIT]`, Samples removed or intentional).
- Regenerate CVs with the production URL: `NEXT_PUBLIC_SITE_URL=https://<domain> npm run build && npm run build:cv`, commit the PDFs.
- Run `BASE_URL=https://<domain> npm run test:e2e`.
- Search Console: verify the domain, submit `/sitemap.xml`.
- After a week without CSP reports, switch `Content-Security-Policy-Report-Only` → `Content-Security-Policy`.

## Release & rollback
Tag releases (`v1.0.0`). Rollback = "Promote previous deployment" in Vercel (seconds), then fix forward on a branch.
Code rollback: `git revert <commit>` → push. Content mistakes: fix the data file and redeploy.
