import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Tic-Tac-Toe (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the live page.
 */
const cover = {
  src: "/images/coding/tic-tac-toe-cover.webp",
  alt: "A Tic Tac Toe board of cream squares with red X and O marks on a teal background, with a Reset Game button below.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "tic-tac-toe",
  title: "Tic Tac Toe",
  summary:
    "A two-player Tic Tac Toe game with winner and draw detection, built with HTML, CSS and JavaScript.",
  discipline: "coding",
  category: "apps",
  date: "2024-09-18",
  personal: true,
  order: 20,
  status: "live",
  stack: ["HTML","CSS","JavaScript"],
  repo: "itzSomnath/Tic-Tac-Toe",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Tic-Tac-Toe/", title: "Tic Tac Toe, live page" },
  links: [
    { label: "Live demo", href: "https://itzsomnath.github.io/Tic-Tac-Toe/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Tic-Tac-Toe", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "Two players take turns placing X and O on a 3 × 3 board. The game checks all eight winning lines after every move and announces the winner, or a draw when the board is full.",
    technologies: ["HTML","CSS","JavaScript","GitHub Pages"],
    output: [{"label":"How to play","value":"Click an empty square; two players take turns"}],
  },
};
export default project;
