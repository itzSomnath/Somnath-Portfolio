import type { ProjectInput } from "../../schema";

/**
 * A real project: the website for Velora Visuals, the photography and videography studio
 * where the owner works as Junior Album Designer. Designed and built by the owner (confirmed 18 Dec 2026).
 * Public at github.com/itzSomnath/Velora-Visuals. Testimonials on that site are real (owner confirmed).
 * Cover: a capture of the site's hero.
 */
const cover = {
  src: "/images/coding/velora-visuals-cover.webp",
  alt: "The Velora Visuals homepage: a Bengali bride in a red and gold sari with a white topor, beside the headline “Capturing Moments Forever.” and View Work and Book Your Date buttons.",
  w: 2560,
  h: 1600,
  focal: "50% 50%",
};

const project: ProjectInput = {
  slug: "velora-visuals",
  title: "Velora Visuals – Studio Website",
  summary:
    "A cinematic website for Velora Visuals, a wedding and events photography studio in Durgapur, with an auto-loading portfolio, team, testimonials and booking.",
  discipline: "coding",
  category: "web",
  date: "2026-12-13",
  personal: false,
  role: "Designed and built the website (Junior Album Designer at Velora Visuals)",
  order: 5.5,
  status: "live",
  stack: ["HTML", "CSS", "JavaScript", "Google Apps Script"],
  repo: "itzSomnath/Velora-Visuals",
  cover,
  preview: { kind: "iframe", url: "https://itzsomnath.github.io/Velora-Visuals/", title: "Velora Visuals studio website, live" },
  links: [
    { label: "Live site", href: "https://itzsomnath.github.io/Velora-Visuals/", kind: "demo" },
    { label: "Source on GitHub", href: "https://github.com/itzSomnath/Velora-Visuals", kind: "repo" },
  ],
  credits: [{ name: "Velora Visuals team", role: "Photography and videography" }],
  caseStudy: {
    overview:
      "A single-page website for Velora Visuals, the studio led by Tuhin Nayak where I work as Junior Album Designer. A cinematic hero, a portfolio by category, the team, client testimonials and a booking section present the studio's wedding, event and program work.",
    designApproach:
      "Cormorant Garamond headlines with Montserrat, gold accents on dark sections, film grain on the hero and scroll-reveal animation, so the site feels like the studio's photography.",
    technologies: ["HTML", "CSS", "JavaScript", "Google Apps Script (booking backend)", "GitHub Pages"],
    challenges: [
      {
        challenge: "The studio needs to add new photos without touching code.",
        solution: "The portfolio builds itself from numbered photos in each category folder; adding work means uploading files on GitHub and updating one count.",
      },
    ],
    output: [{ label: "Pages", value: "Single-page site: home, about, portfolio, team, testimonials, booking" }],
  },
};
export default project;
