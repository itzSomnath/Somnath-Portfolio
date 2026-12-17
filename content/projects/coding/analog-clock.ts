import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Analog-Clock (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/analog-clock-cover.webp",
  alt: "A dark round analog clock face with white numbers and red, blue and white hands on a charcoal background.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "analog-clock",
  title: "Analog Clock",
  summary:
    "A real-time analog clock with colour-coded hands, built with HTML, CSS and JavaScript.",
  discipline: "coding",
  category: "web",
  date: "2024-10-20",
  personal: true,
  order: 23,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Analog-Clock",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Analog-Clock/", title: "Analog Clock, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Analog-Clock/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Analog-Clock", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "A clean analog clock face whose three hands follow your device's time. The numbers are placed with CSS custom properties and the hands are rotated from JavaScript every second.",
    technologies: ["HTML","CSS custom properties","JavaScript","GitHub Pages"],
    output: [{"label":"How to use","value":"Shows your device's current time"}],
  },
};
export default project;
