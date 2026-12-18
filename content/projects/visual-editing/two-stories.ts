import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/De98bvBvQ9q/
 * The video here is a 10 s muted trailer cut from the post (5 × 2 s); the full film stays on Instagram.
 * Credits and permission confirmed by the owner (18 Dec 2026) — see docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/two-stories-cover.webp", alt: "Split frame titled “Two Stories”: a family watching a festival above, and a child selling balloons on the ground below.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "two-stories",
  title: "Two Stories — Festival Days",
  summary: "A festival reel about two sides of a celebration: those who enjoy the lights and those who work to make them shine.",
  discipline: "visual-editing",
  category: "events",
  date: "2026-10-26",
  order: 9,
  role: "Edit",
  cover,
  video: {
    instagramId: "De98bvBvQ9q",
    src: "/videos/visual-editing/two-stories-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/De98bvBvQ9q/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/De98bvBvQ9q/", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Shoot" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "A festival reel in two halves: one side filled with laughter and memories, the other with the hard work and silent sacrifice behind the celebration.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
