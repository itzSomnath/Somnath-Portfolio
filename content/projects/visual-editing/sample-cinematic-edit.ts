import type { ProjectInput } from "../../schema";
import { sampleImage, sampleVideoSrc } from "../../media";

const project: ProjectInput = {
  slug: "sample-cinematic-edit",
  title: "Sample Cinematic Edit",
  summary: "Short description of the piece and its intent. [EDIT]",
  discipline: "visual-editing",
  category: "cinematic",
  sample: true,
  featured: true,
  order: 1,
  role: "Edit · colour · sound [EDIT]",
  software: ["[EDIT · e.g. DaVinci Resolve]"],
  cover: sampleImage("ve-cinematic-poster", 1920, 1080, "POSTER FRAME · 16:9"),
  video: {
    src: sampleVideoSrc("cinematic-16x9"),
    type: "video/webm",
    poster: sampleImage("ve-cinematic-poster", 1920, 1080, "POSTER FRAME · 16:9"),
    durationSec: 12,
    aspect: "16:9",
  },
  caseStudy: {
    overview: "[EDIT] What the piece is, who it was for and where it was published.",
    objective: "[EDIT] What the edit needed to achieve.",
    creativeApproach: "[EDIT] Pacing, music, structure and the look you chose — and why.",
    process: [
      "[EDIT] Selects and story structure",
      "[EDIT] Rough cut to music",
      "[EDIT] Colour and sound pass",
      "[EDIT] Delivery and review",
    ],
    output: [
      { label: "Format", value: "[EDIT]" },
      { label: "Duration", value: "[EDIT]" },
      { label: "Platform", value: "[EDIT]" },
    ],
  },
  images: [
    sampleImage("ve-cinematic-still-1", 1920, 1080, "STILL · 16:9"),
    sampleImage("ve-cinematic-still-2", 1920, 1080, "STILL · 16:9"),
    sampleImage("ve-cinematic-still-3", 1920, 1080, "STILL · 16:9"),
  ],
};
export default project;
