import type { ProjectInput } from "../../schema";

/**
 * A real project: a browser jumping game on an HTML canvas, live on GitHub Pages.
 * Facts from the owner's description and the public repository (created 17 Dec 2026).
 * Cover: a capture of the live game's canvas, set on the site background.
 */
const cover = {
  src: "/images/coding/doodle-jump-game-cover.webp",
  alt: "The game's canvas: green platforms stacked up a white playfield with the yellow player block jumping between them.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "doodle-jump-game",
  title: "Doodle Jump Game",
  summary:
    "An arcade-style jumping game in the browser, playable with the keyboard or by touch on a phone: jump between platforms and keep climbing higher without falling off the screen.",
  discipline: "coding",
  category: "experiments",
  date: "2026-12-17",
  personal: true,
  featured: true,
  order: 1,
  status: "live",
  stack: ["JavaScript", "HTML Canvas", "HTML", "CSS"],
  repo: "itzSomnath/Doodle-Jump-Game",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Doodle-Jump-Game/", title: "Doodle Jump Game — live, playable in the browser" },
  links: [
    { label: "Play live", href: "https://itzsomnath.github.io/Doodle-Jump-Game/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Doodle-Jump-Game", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "A fun and interactive arcade-style jumping game inspired by the classic Doodle Jump. The player jumps between platforms, continuously climbing higher while avoiding falling off the screen. Built with interactive gameplay mechanics, dynamic platform positioning, and a simple, engaging visual design.",
    technologies: ["JavaScript", "HTML Canvas", "Pointer Events (touch)", "HTML", "CSS", "GitHub Pages"],
    output: [
      { label: "Keyboard", value: "Left and right arrow keys" },
      { label: "Phone / tablet", value: "Touch and hold the left or right side of the screen" },
    ],
  },
};
export default project;
