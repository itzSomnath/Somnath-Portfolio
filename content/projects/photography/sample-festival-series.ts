import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-festival-series",
  title: "Sample Festival Series",
  summary: "A featured series from a festival — told in twelve frames. [EDIT]",
  discipline: "photography",
  category: "festivals",
  sample: true,
  featured: true,
  order: 1,
  location: "[EDIT]",
  camera: "[EDIT]",
  cover: sampleImage("ph-festival-series-cover", 2520, 1080, "FEATURED SERIES · 21:9"),
  images: [
    sampleImage("ph-festival-series-01", 1800, 1200, "FESTIVAL · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]", exif: "[EDIT: focal length · aperture · shutter · ISO]" }),
    sampleImage("ph-festival-series-02", 1600, 2000, "DETAIL · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-03", 1200, 1800, "PORTRAIT · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-04", 1800, 1200, "CROWD · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-05", 1600, 1600, "LIGHT · 1:1", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-06", 1600, 2000, "RITUAL · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-07", 1800, 1200, "FESTIVAL · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-08", 1200, 1800, "DETAIL · 2:3", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-09", 1920, 1080, "PORTRAIT · 16:9", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-10", 1600, 2000, "CROWD · 4:5", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-11", 1800, 1200, "LIGHT · 3:2", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
    sampleImage("ph-festival-series-12", 1600, 1600, "RITUAL · 1:1", undefined, { caption: "Sample caption · [EDIT: place · year]" }),
  ],
  caseStudy: {
    overview: "[EDIT] The story behind the series: where, when and why.",
    creativeApproach: "[EDIT] Light, lenses, framing and the edit — what ties the set together.",
    process: ["[EDIT] Preparation and permissions", "[EDIT] Shooting", "[EDIT] Selection and grading"],
  },
};
export default project;
