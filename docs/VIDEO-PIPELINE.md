# Video pipeline (Part 07)

**Short loops (reels, featured clip)** — self-hosted, muted, autoplay when ≥ 60 % visible, one at a time.
```bash
# 1080×1920 reel → ~2–4 MB, 6–20 s, no audio track needed for the loop
ffmpeg -i master.mov -t 15 -an -vf "scale=720:-2,fps=30" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 reel.webm
ffmpeg -i master.mov -t 15 -an -vf "scale=720:-2,fps=30" -c:v libx264 -profile:v high -crf 26 -movflags +faststart reel.mp4
ffmpeg -ss 2 -i master.mov -frames:v 1 -vf "scale=1080:-2" poster.jpg   # then npm run media:images
```
Content: `video: { src: "/videos/<file>.webm", type: "video/webm", poster: {…}, aspect: "9:16", durationSec: 15 }`.
Put files under `public/videos/` (small loops only) or on a media host and set `NEXT_PUBLIC_VIDEO_ORIGIN` so the CSP allows it.

**Long-form** — never self-hosted: set `youtubeId` or `vimeoId`. A poster facade is shown and the
privacy-enhanced player (`youtube-nocookie.com`) loads only after the visitor clicks Play.

Behaviour: poster first; source attached only when near the viewport; Save-Data, 2g/3g and reduced-motion
visitors get posters (tap to play); stalls > 8 s show Retry and a "Watch on…" link; controls are keyboard
operable (Space/K, M, F, ←/→ on the scrubber). Sample loops: `npm run media:videos`.
