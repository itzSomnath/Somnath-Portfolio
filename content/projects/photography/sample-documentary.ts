import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-documentary",
  title: "Sample Documentary Frames",
  summary: "Observational frames — people, places and work. [EDIT]",
  discipline: "photography",
  category: "documentary",
  sample: true,
  order: 4,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-documentary-cover", 1800, 1200, "DOCUMENTARY · 3:2"),
  images: [
    sampleImage("ph-documentary-01", 1800, 1200, "DOCUMENTARY · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-documentary-02", 1600, 2000, "STREET · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-documentary-03", 1800, 1200, "DOCUMENTARY · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-documentary-04", 1920, 1080, "STREET · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-documentary-05", 1200, 1800, "DOCUMENTARY · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
