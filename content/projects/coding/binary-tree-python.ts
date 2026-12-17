import type { ProjectInput } from "../../schema";

/**
 * A real project, public at github.com/itzSomnath/Binary-Tree-Python (published 18 Dec 2026).
 * Date: when the project's files were last edited. Cover: a capture of the program's real output.
 */
const cover = {
  src: "/images/coding/binary-tree-python-cover.webp",
  alt: "A terminal window showing the binary tree printed as an indented diagram, followed by its in-order, pre-order and post-order traversals.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "binary-tree-python",
  title: "Binary Tree – Python Data Structure",
  summary:
    "A beginner-friendly binary tree in Python that prints the tree as a diagram and walks it three ways.",
  discipline: "coding",
  category: "software",
  date: "2026-04-13",
  personal: true,
  order: 24,
  status: "completed",
  stack: ["Python"],
  repo: "itzSomnath/Binary-Tree-Python",
  cover,
  preview: { kind: "screenshot", image: cover },
  links: [
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Binary-Tree-Python", kind: "repo" },
  ],
  caseStudy: {
    overview:
      "A small, readable Python program for learning how binary trees work. It builds a six-node tree, draws its structure in the terminal and prints the in-order, pre-order and post-order traversals, each written with recursion.",
    technologies: ["Python 3 (standard library)","Recursion"],
    output: [{"label":"Run","value":"python3 BinaryTree.py"},{"label":"In-order output","value":"2 5 7 10 15 20"}],
  },
};
export default project;
