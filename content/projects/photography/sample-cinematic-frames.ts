import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-cinematic-frames",
  title: "Sample Cinematic Frames",
  summary: "Wide, graded frames composed like stills from a film. [EDIT]",
  discipline: "photography",
  category: "cinematic",
  sample: true,
  order: 5,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-cinematic-frames-cover", 1920, 1080, "CINEMATIC · 16:9"),
  images: [
    sampleImage("ph-cinematic-frames-01", 1920, 1080, "CINEMATIC · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-cinematic-frames-02", 1920, 1080, "CINEMATIC · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-cinematic-frames-03", 1200, 1800, "CINEMATIC · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-cinematic-frames-04", 1920, 1080, "CINEMATIC · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
