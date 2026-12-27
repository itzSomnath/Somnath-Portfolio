# Image pipeline (Part 06)

1. Put originals in `media-masters/<folder>/` (git-ignored — back them up in two places).
2. `npm run media:images` (or `npm run media:images -- photography`):
   - long edge ≤ 2560 px, WebP q82, sRGB, orientation applied,
   - **all metadata stripped, including GPS** (EXIF you *want* to show goes in the content file's `exif` field),
   - writes `public/images/<folder>/<name>.webp` and a 16 px blur placeholder into `content/generated/blur.json`.
3. Reference it in the project file: `{ src: "/images/photography/name.webp", alt: "…", w: 2560, h: 1707 }`
   (the script prints the dimensions). Alt text is required — describe what matters in the picture.
4. `npm run build` makes AVIF (96…2560 px) and WebP (640, 1600 px) files from that one master (`scripts/image-variants.mjs`); `sizes` is set per layout.

Crops (Part 04): hero portrait 4:5 desktop / 3:4 mobile (art-directed), about 4:5, band 21:9 desktop / 4:5 mobile,
project covers 16:10, photo series free ratio. Set `focal: "50% 30%"` to keep a face in frame when cropped.

Rules: your face is never altered or AI-generated; retouching follows normal photographic practice only.
Placeholders: `npm run media:placeholders` regenerates the labelled sample frames in `public/images/samples/`.
