import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/DhmULZjOp4P/
 * The video here is a 10 s muted trailer cut from the reel (5 × 2 s); the full video stays on Instagram.
 * Course assignment: the footage belongs to the course, and the page says so. See docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/documentary-style-edit.webp", alt: "A man in profile against window blinds beside a wall of tools, with the words “visual storytelling”.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "documentary-style-edit",
  title: "Visual Storytelling — Documentary-Style Edit",
  summary: "A course assignment in documentary style: a talk about editing, told through detail shots, with the speaker's face kept for later.",
  discipline: "visual-editing",
  category: "experiments",
  date: "2026-12-31",
  personal: true,
  order: 18,
  role: "Edit",
  cover,
  video: {
    instagramId: "DhmULZjOp4P",
    src: "/videos/visual-editing/documentary-style-edit-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/DhmULZjOp4P/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/DhmULZjOp4P/", kind: "external" }],
  credits: [{ name: "Tharun Speaks", role: "Footage, course material" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "Practice work from the Tharun Speaks video editing course. The footage is the course's own; the edit is mine. It opens on details and dark rooms, and shows the speaker only when the words need a face.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
