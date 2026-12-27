# Traffic: what happens when many people visit

Measured on 27 Dec 2026. Every page is finished at build time and served from Vercel's CDN, so many visitors at the
same moment do not slow the site down: no page is computed during a visit. The limit is the monthly allowance of the
free (Hobby) plan. Vercel pauses the site when it is used up.

| Free plan, per month | Allowance |
| --- | --- |
| Requests | 1,000,000 |
| Data | 100 GB |
| Pictures resized by Vercel | 5,000 |

Sources: https://vercel.com/docs/plans/hobby and https://vercel.com/docs/limits/fair-use-guidelines

## One visit to the home page, scrolled to the end

| | Before | Now | With a second address |
| --- | --- | --- | --- |
| Requests to Vercel | 89 to 92 | 46 | 2 |
| Data | about 1.2 MB | about 1.1 MB | about 40 KB |
| Pictures resized during visits | yes | none | none |

Vercel Web Analytics adds about two requests per visit. So the free plan carries roughly 20,000 full visits a month now,
and more than 100,000 with a second address.

## What keeps a visit small

- `scripts/image-variants.mjs` makes every picture size during `npm run build` (never run `next build` alone). Finished
  files stay in `.next/cache/img`, so only new pictures cost time. `components/media/Picture.tsx` uses them.
- `components/ui/Link.tsx` loads the next page only when the visitor points at, touches or focuses the link. Always use it
  instead of `next/link`.
- Videos load when they are about to play, 0.4 s after they come to rest on the screen (`hooks/VideoManager.tsx`).
- Share images are drawn at build time (`lib/og.tsx`).
- The contact form takes 5 messages per visitor and 60 in all per 10 minutes, counted per server instance.
- `tests/e2e/smoke.spec.ts` fails when a visit grows again.

## A second address for the heavy files (ready, not switched on)

Set `NEXT_PUBLIC_ASSET_ORIGIN` for the build and scripts, styles, fonts, pictures, logos and videos come from there.
`node scripts/collect-assets.mjs` collects them in `.assets/`. Cloudflare Pages fits: requests and data for plain files are free
and unlimited (https://developers.cloudflare.com/pages/functions/pricing/), with at most 20,000 files of 25 MiB each. We have about 2,300.

- The files must come from the same build as the site, and must be uploaded before the site goes live.
- If the second address is down, the site has no styles or pictures. To switch back, remove the variable and deploy again.
- Tested on this Mac with a second local server: all browser tests passed. Not yet tested with Cloudflare.

Never load-test the live site: it uses up the same allowance.
