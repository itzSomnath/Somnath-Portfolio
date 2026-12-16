import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-event-story",
  title: "Sample Event Story",
  summary: "An event documented from preparation to close. [EDIT]",
  discipline: "photography",
  category: "events",
  sample: true,
  order: 3,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-event-story-cover", 1800, 1200, "EVENT · 3:2"),
  images: [
    sampleImage("ph-event-story-01", 1800, 1200, "EVENT · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-event-story-02", 1800, 1200, "DETAIL · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-event-story-03", 1600, 2000, "EVENT · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-event-story-04", 1920, 1080, "DETAIL · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-event-story-05", 1200, 1800, "EVENT · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-event-story-06", 1800, 1200, "DETAIL · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
