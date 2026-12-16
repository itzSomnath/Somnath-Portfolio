import { renderOg, OG_SIZE } from "@/lib/og";
import { siteMedia } from "@/content/site-media";

export const alt = "Somnath — Where Creativity Meets Technology.";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Default social preview: wordmark left, portrait right, headline below. */
export default function Image() {
  return renderOg({
    eyebrow: "B.Tech Engineering Student · Developer · Photographer · Video Editor",
    title: "Where Creativity",
    italic: "Meets Technology.",
    footer: "Durgapur, West Bengal",
    image: siteMedia.hero.src,
  });
}
