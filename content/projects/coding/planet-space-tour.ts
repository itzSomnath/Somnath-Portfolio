import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Planet-Space-Tour (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/planet-space-tour-cover.webp",
  alt: "A space-tour page with a glowing orange Sun on a starry nebula background, facts about the Sun on either side and arrow buttons.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "planet-space-tour",
  title: "Planet – Space Tour Slider",
  summary:
    "An animated space-themed slider that rotates through the Sun, Earth, Mars and Jupiter with facts about each.",
  discipline: "coding",
  category: "web",
  date: "2025-04-22",
  personal: true,
  order: 16,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Planet-Space-Tour",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Planet-Space-Tour/", title: "Planet Space Tour, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Planet-Space-Tour/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Planet-Space-Tour", kind: "repo" },
  ],
  credits: [{"name":"codingminku","role":"Design tutorial"}],
  caseStudy: {
    overview:
      "A landing page for an imaginary space tour. The arrow buttons rotate the current planet out of view and bring in the next, while the galaxy background turns the other way and the facts panel updates.",
    technologies: ["HTML","CSS transitions","JavaScript","GitHub Pages"],
    output: [{"label":"How to use","value":"Use the ← and → buttons"}],
  },
};
export default project;
