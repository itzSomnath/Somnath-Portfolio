import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-personal-work",
  title: "Sample Personal Work",
  summary: "Personal photographs made for no one but the practice. [EDIT]",
  discipline: "photography",
  category: "personal",
  sample: true,
  featured: true,
  personal: true,
  order: 6,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-personal-work-cover", 1600, 1600, "PERSONAL · 1:1"),
  images: [
    sampleImage("ph-personal-work-01", 1600, 1600, "PERSONAL · 1:1", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-personal-work-02", 1600, 2000, "STILL LIFE · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-personal-work-03", 1800, 1200, "PERSONAL · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-personal-work-04", 1200, 1800, "STILL LIFE · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-personal-work-05", 1600, 2000, "PERSONAL · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
