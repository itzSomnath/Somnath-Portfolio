import type { ProjectInput } from "../../schema";

/**
 * Real work, published at https://www.instagram.com/p/Dho5x2YzAgs/
 * The video here is a 10 s muted trailer cut from the reel (5 × 2 s); the full video stays on Instagram.
 * Course assignment: the footage belongs to the course, and the page says so. See docs/permissions-log.md. Date: Instagram post date.
 */
const cover = { src: "/images/visual-editing/heartbeat-edit.webp", alt: "Two people in silhouette by the water at sunset, with the caption “before the world told you who you should be?”.", w: 1280, h: 720, focal: "50% 50%" };

const project: ProjectInput = {
  slug: "heartbeat-edit",
  title: "Heartbeat — Music-Led Edit",
  summary: "A course assignment on music: a short motivational film cut so that the song leads the picture.",
  discipline: "visual-editing",
  category: "experiments",
  date: "2027-01-01",
  personal: true,
  order: 17,
  role: "Edit",
  cover,
  video: {
    instagramId: "Dho5x2YzAgs",
    src: "/videos/visual-editing/heartbeat-edit-trailer.mp4",
    type: "video/mp4",
    durationSec: 10,
    poster: cover,
    aspect: "16:9",
    externalUrl: "https://www.instagram.com/p/Dho5x2YzAgs/",
    externalLabel: "Watch on Instagram",
  },
  links: [{ label: "Watch on Instagram", href: "https://www.instagram.com/p/Dho5x2YzAgs/", kind: "external" }],
  credits: [{ name: "Tharun Speaks", role: "Footage, course material" }, { name: "Somnath Low", role: "Editing" }],
  caseStudy: {
    overview: "Practice work from the Tharun Speaks video editing course. The footage is the course's own; the edit is mine. The song is the heart of the film, and the key words land on its beat.",
    output: [{ label: "Format", value: "Horizontal 16:9 film" }, { label: "On this site", value: "10-second muted trailer" }, { label: "Full video", value: "Instagram" }],
  },
};
export default project;
