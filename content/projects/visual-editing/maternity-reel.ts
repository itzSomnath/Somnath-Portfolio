import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.youtube.com/shorts/NwqR0G7lnpA
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md.
 */
const cover = { src: "/images/visual-editing/maternity-reel-cover.webp", alt: "Cover “Maternity Journey — baby on the way”: tiny red and white knitted baby booties with puppy faces on the grass.", w: 405, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "maternity-reel",
  title: "A Little Miracle Is on the Way — Maternity Reel",
  summary: "A tender maternity reel for Success Moment, telling the story of a couple waiting for their baby.",
  discipline: "visual-editing",
  category: "reels",
  order: 11,
  role: "Edit (with the Success Moment team)",
  cover,
  // No youtubeId: YouTube refuses to play this Short on other sites ("Video unavailable"
  // inside the embed, checked 18 Dec 2026), so the site shows the cover and links out instead.
  video: {
    poster: cover,
    aspect: "9:16",
    durationSec: 69,
    uploadDate: "2026-12-18",
    externalUrl: "https://www.youtube.com/shorts/NwqR0G7lnpA",
    externalLabel: "Watch on YouTube",
  },
  links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/shorts/NwqR0G7lnpA", kind: "external" }],
  credits: [{ name: "Success Moment team", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A maternity reel for Success Moment: an expecting couple outdoors, with small details like knitted baby booties, edited into a short story about the baby on the way.",
    output: [{ label: "Format", value: "Vertical 9:16 reel" }, { label: "Duration", value: "1:09" }, { label: "Platform", value: "YouTube Shorts" }],
  },
};
export default project;
