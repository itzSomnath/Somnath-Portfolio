import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

/**
 * Long-form video: hosted on YouTube/Vimeo and shown behind a click-to-load facade.
 * Add `youtubeId: "…"` (or `vimeoId`) once the real video is published.
 */
const project: ProjectInput = {
  slug: "sample-long-form",
  title: "Sample Long-form Story",
  summary: "A longer edited story — embedded from YouTube only after you click play. [EDIT]",
  discipline: "visual-editing",
  category: "long-form",
  sample: true,
  order: 7,
  role: "Edit · colour · sound [EDIT]",
  software: ["[EDIT · e.g. DaVinci Resolve]"],
  cover: sampleImage("ve-longform-poster", 1920, 1080, "LONG-FORM POSTER · 16:9"),
  video: {
    poster: sampleImage("ve-longform-poster", 1920, 1080, "LONG-FORM POSTER · 16:9"),
    aspect: "16:9",
  },
  caseStudy: {
    overview: "[EDIT] What the story is about and who it was made for.",
    objective: "[EDIT] What it needed to communicate.",
    creativeApproach: "[EDIT] Structure, interviews, b-roll and music choices.",
    process: ["[EDIT] Logging and selects", "[EDIT] Story edit", "[EDIT] Colour, sound and captions"],
    output: [
      { label: "Format", value: "[EDIT]" },
      { label: "Duration", value: "[EDIT]" },
      { label: "Platform", value: "YouTube [EDIT]" },
    ],
  },
};
export default project;
