import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-portrait-series",
  title: "Sample Portrait Series",
  summary: "Portraits made with natural light and a quiet palette. [EDIT]",
  discipline: "photography",
  category: "portraits",
  sample: true,
  featured: true,
  order: 2,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-portrait-series-cover", 1600, 2000, "PORTRAIT · 4:5"),
  images: [
    sampleImage("ph-portrait-series-01", 1600, 2000, "PORTRAIT · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-portrait-series-02", 1200, 1800, "PORTRAIT · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-portrait-series-03", 1600, 2000, "PORTRAIT · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-portrait-series-04", 1800, 1200, "PORTRAIT · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-portrait-series-05", 1600, 2000, "PORTRAIT · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-portrait-series-06", 1600, 1600, "PORTRAIT · 1:1", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
