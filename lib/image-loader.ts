/**
 * Chooses the ready-made file for a picture and a width (made by scripts/image-variants.mjs).
 * next.config.ts sets IMG_BASE for a production build; without it (next dev, unit tests) the original is used.
 * No "use client" here: server components (Picture, ArtDirectedImage) call these functions too.
 */
const BASE = process.env.IMG_BASE ?? "";
const PICTURE = /^\/images\/(.+)\.webp$/;

const file = (src: string, width: number, format: "avif" | "webp") => {
  const name = BASE && PICTURE.exec(src)?.[1];
  return name ? `${BASE}/${name}-${width}.${format}` : `${src}?w=${width}`;
};

type Args = { src: string; width: number };

/** Null where only the original exists: then no AVIF source is offered */
export const avifLoader = (src: string) => (BASE && PICTURE.test(src) ? (a: Args) => file(a.src, a.width, "avif") : null);

/** WebP, for browsers without AVIF: two sizes are enough */
export default function imageLoader({ src, width }: Args) {
  return file(src, BASE ? (width <= 640 ? 640 : 1600) : width, "webp");
}
