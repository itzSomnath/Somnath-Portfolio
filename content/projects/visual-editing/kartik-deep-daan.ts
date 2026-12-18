import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Df7U-GSPnGn/
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/kartik-deep-daan.webp", alt: "Title card “Kartik Maas Deep Daan”: devotees offering small oil lamps in front of a picture of Lord Damodara.", w: 640, h: 1137, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "kartik-deep-daan",
  title: "Kartik Maas — Deep Daan",
  summary: "A Kartik month reel of devotees offering lamps to Lord Damodara.",
  discipline: "visual-editing",
  category: "events",
  date: "2026-11-19",
  order: 11,
  role: "Edit",
  cover,
  video: {
    instagramId: "Df7U-GSPnGn",
    poster: cover,
    aspect: "9:16",
    externalUrl: "https://www.instagram.com/p/Df7U-GSPnGn/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Df7U-GSPnGn/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A Deep Daan reel from Kartik month: one lamp, endless devotion, as devotees offer lamps to Lord Damodara.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Platform", value: "Instagram" }],
  },
};
export default project;
