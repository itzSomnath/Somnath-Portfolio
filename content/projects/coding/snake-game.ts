import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Snake-Game (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/snake-game-cover.webp",
  alt: "A black Snake game board with a short green snake and a red apple.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "snake-game",
  title: "Snake Game",
  summary:
    "The classic Snake arcade game on an HTML canvas: eat apples, grow longer and avoid your own tail.",
  discipline: "coding",
  category: "apps",
  date: "2023-12-08",
  personal: true,
  order: 19,
  status: "live",
  stack: ["JavaScript","HTML5 Canvas"],
  repo: "itzSomnath/Snake-Game",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Snake-Game/", title: "Snake Game, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Snake-Game/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Snake-Game", kind: "repo" },
  ],
  credits: [{"name":"Steven Lambert — “Basic Snake HTML Game”","role":"Starting code"}],
  caseStudy: {
    overview:
      "Guide the snake to the apples. Every apple makes it one cell longer; crossing an edge wraps to the other side, and hitting your own body restarts the game.",
    technologies: ["JavaScript","HTML5 Canvas","requestAnimationFrame game loop","CSS","GitHub Pages"],
    output: [{"label":"Controls","value":"Arrow keys (keyboard needed)"}],
  },
};
export default project;
