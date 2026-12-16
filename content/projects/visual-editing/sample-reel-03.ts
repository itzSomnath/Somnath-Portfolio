import type { ProjectInput } from "../../schema";
import { sampleImage, sampleVideoSrc } from "../../media";

const project: ProjectInput = {
  slug: "sample-reel-03",
  title: "Sample Event Reel",
  summary: "One-line description of the reel and where it was published. [EDIT]",
  discipline: "visual-editing",
  category: "reels",
  sample: true,
  featured: false,
  order: 6,
  role: "Edit [EDIT]",
  software: ["[EDIT · e.g. DaVinci Resolve]"],
  cover: sampleImage("ve-reel-03-poster", 1080, 1920, "REEL POSTER · 9:16"),
  video: {
    src: sampleVideoSrc("reel-03"),
    type: "video/webm",
    poster: sampleImage("ve-reel-03-poster", 1080, 1920, "REEL POSTER · 9:16"),
    durationSec: 8,
    aspect: "9:16",
  },
  caseStudy: {
    overview: "[EDIT] What the reel shows and who it was made for.",
    creativeApproach: "[EDIT] Hook, rhythm and pacing decisions.",
    process: ["[EDIT] Selects", "[EDIT] Cut to the beat", "[EDIT] Titles, colour and export"],
    output: [
      { label: "Format", value: "Vertical 9:16 [EDIT]" },
      { label: "Duration", value: "[EDIT]" },
      { label: "Platform", value: "[EDIT]" },
    ],
  },
};
export default project;
