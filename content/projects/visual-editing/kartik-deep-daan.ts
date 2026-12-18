import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Df7U-GSPnGn/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/kartik-deep-daan-cover.webp", alt: "Title card “Kartik Maas Deep Daan”: devotees offering small oil lamps in front of a picture of Lord Damodara.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "kartik-deep-daan",
  title: "Kartik Maas — Deep Daan",
  summary: "A Kartik month reel of devotees offering lamps to Lord Damodara.",
  discipline: "visual-editing",
  category: "spiritual",
  date: "2026-11-19",
  featured: true,
  order: 5,
  role: "Edit",
  cover,
  video: {
    instagramId: "Df7U-GSPnGn",
    src: "/videos/visual-editing/kartik-deep-daan-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/Df7U-GSPnGn/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Df7U-GSPnGn/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A Deep Daan reel from Kartik month: one lamp, endless devotion, as devotees offer lamps to Lord Damodara.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
