import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

/**
 * Engineering projects show ONLY real information. Empty optional fields are
 * hidden on the page — never fill them with guesses.
 */
const project: ProjectInput = {
  slug: "sample-technical-study",
  title: "Sample Technical Study",
  summary: "One-line description of what was built and why. [EDIT]",
  discipline: "engineering",
  category: "technical",
  sample: true,
  featured: true,
  order: 3,
  status: "completed",
  cover: sampleImage("en-technical-study-photo", 1600, 1200, "PROJECT PHOTO · 4:3"),
  caseStudy: {
    overview: "[EDIT] What the project is in two or three sentences.",
    problem: "[EDIT] The problem you set out to solve.",
    objective: "[EDIT] What a successful result looks like — measurable if possible.",
    designApproach: "[EDIT] How you approached the design and why.",
    components: ["[EDIT: component or material]", "[EDIT: component or material]"],
    technologies: ["[EDIT: technology]"],
    process: ["[EDIT] Research", "[EDIT] Design", "[EDIT] Build", "[EDIT] Test"],
    challenges: [{ challenge: "[EDIT] A real difficulty you hit.", solution: "[EDIT] How you solved or worked around it." }],
    result: "[EDIT] What happened — only results you can show.",
    figures: [
      sampleImage("en-technical-study-diagram", 1600, 1000, "DIAGRAM · technical drawing", "Placeholder for a labelled technical diagram (sample)", { caption: "Diagram caption with scale / units note [EDIT]" }),
    ],
  },
  images: [sampleImage("en-technical-study-photo", 1600, 1200, "PROJECT PHOTO · 4:3")],
  links: [
    { label: "Report (PDF)", href: "", kind: "doc" },
    { label: "Schematic (PDF)", href: "", kind: "doc" },
    { label: "Repository", href: "", kind: "repo" },
  ],
};
export default project;
