import type { ProjectInput } from "../../schema";
import { sampleImage } from "../../media";

const project: ProjectInput = {
  slug: "sample-web-app",
  title: "Sample Web App",
  summary: "One-sentence description of what it does and who it is for. [EDIT]",
  discipline: "coding",
  category: "web",
  sample: true,
  featured: true,
  order: 11,
  status: "live",
  stack: ["[EDIT] stack", "[EDIT] stack"],
  cover: sampleImage("co-web-app-screen", 1600, 1000, "SCREENSHOT · 16:10"),
  /** Add "owner/name" of a PUBLIC repository — private repos are never listed. */
  // repo: "your-handle/your-repo",
  preview: { kind: "iframe", url: "/demos/sample-project/index.html", title: "Live preview of Sample Web App" },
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
