import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-photo-retouch",
  title: "Sample Photo Retouch",
  summary: "Photo editing: exposure, colour balance and clean-up — never altering identity. [EDIT]",
  discipline: "visual-editing",
  category: "photo-editing",
  sample: true,
  featured: true,
  order: 8,
  role: "Photo editing [EDIT]",
  software: ["[EDIT · photo-editing software]"],
  cover: sampleImage("ve-retouch-after", 1800, 1200, "PHOTO EDIT · AFTER · 3:2"),
  images: [
    sampleImage("ve-retouch-before", 1800, 1200, "PHOTO EDIT · BEFORE · 3:2", undefined, { caption: "Before [EDIT]" }),
    sampleImage("ve-retouch-after", 1800, 1200, "PHOTO EDIT · AFTER · 3:2", undefined, { caption: "After [EDIT]" }),
  ],
  caseStudy: {
    overview: "[EDIT] What the image was for and what the edit needed to fix.",
    creativeApproach: "[EDIT] The look you aimed for. Retouching follows normal photographic practice only.",
    process: ["[EDIT] Exposure and white balance", "[EDIT] Colour grade", "[EDIT] Dust and distraction clean-up"],
  },
};
export default project;
