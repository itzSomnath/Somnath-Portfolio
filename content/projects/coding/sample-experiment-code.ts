import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-experiment-code",
  title: "Sample Code Experiment",
  summary: "One-sentence description of what it does and who it is for. [EDIT]",
  discipline: "coding",
  category: "experiments",
  sample: true,
  order: 13,
  status: "archived",
  stack: ["[EDIT] stack", "[EDIT] stack"],
  cover: sampleImage("co-experiment-code-screen", 1600, 1000, "SCREENSHOT · 16:10"),
  /** Add "owner/name" of a PUBLIC repository — private repos are never listed. */
  // repo: "your-handle/your-repo",
  preview: { kind: "screenshots", images: [sampleImage("co-experiment-code-screen", 1600, 1000, "SCREENSHOT · 16:10"), sampleImage("co-experiment-code-screen-2", 1600, 1000, "SCREENSHOT 2 · 16:10"), sampleImage("co-experiment-code-screen-3", 1600, 1000, "SCREENSHOT 3 · 16:10")] },
  links: [
    { label: "Live demo", href: "", kind: "demo" },
    { label: "GitHub", href: "", kind: "repo" },
  ],
  caseStudy: {
    overview: "[EDIT] What it is and who it is for.",
    problem: "[EDIT] The problem it solves.",
    designApproach: "[EDIT] Architecture and key decisions.",
    technologies: ["[EDIT]"],
    process: ["[EDIT] Plan", "[EDIT] Build", "[EDIT] Test", "[EDIT] Ship"],
    challenges: [{ challenge: "[EDIT] A real bug or constraint.", solution: "[EDIT] How you fixed it." }],
    result: "[EDIT] Outcome — users, performance or what you learned.",
  },
};
export default project;
