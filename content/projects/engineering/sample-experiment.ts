import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

/**
 * Engineering projects show ONLY real information. Empty optional fields are
 * hidden on the page — never fill them with guesses.
 */
const project: ProjectInput = {
  slug: "sample-experiment",
  title: "Sample Experiment",
  summary: "One-line description of what was built and why. [EDIT]",
  discipline: "engineering",
  category: "experiment",
  sample: true,
  order: 2,
  status: "in-progress",
  cover: sampleImage("en-experiment-photo", 1600, 1200, "PROJECT PHOTO · 4:3"),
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
      sampleImage("en-experiment-diagram", 1600, 1000, "DIAGRAM · technical drawing", "Placeholder for a labelled technical diagram (sample)", { caption: "Diagram caption with scale / units note [EDIT]" }),
    ],
  },
  images: [sampleImage("en-experiment-photo", 1600, 1200, "PROJECT PHOTO · 4:3")],
  links: [
    { label: "Report (PDF)", href: "", kind: "doc" },
    { label: "Schematic (PDF)", href: "", kind: "doc" },
    { label: "Repository", href: "", kind: "repo" },
  ],
};
export default project;
