import type { ProjectInput } from "../../schema";

/**
 * A real project: the feedback system of ISKCON Durgapur's Prasadam Festival (25 Dec 2026 to 3 Jan 2027).
 * The live address is left out on purpose while the festival runs: ratings from portfolio visitors would spoil
 * the real ones. The organisers also decided that visitors are not told about any comparison of the stalls,
 * so do not mention or show it here. Every screen comes from a local copy with invented sample data.
 */
const img = (name: string, alt: string, caption?: string) => ({ src: `/images/coding/seva-setu-${name}.webp`, alt, w: 2560, h: 1600, focal: "50% 50%", caption });
const cover = img("cover", "The words Seva Setu beside a printed QR stand for a food stall and a phone showing the star rating page of ISKCON Durgapur's Prasadam Festival.");

const project: ProjectInput = {
  slug: "seva-setu",
  title: "Seva Setu – Food Festival Feedback",
  summary: "A feedback system for ISKCON Durgapur's Prasadam Festival. Visitors scan a stall's QR code and rate the food, and the organisers follow it live.",
  discipline: "coding",
  category: "web",
  date: "2026-12-24",
  personal: false,
  role: "Concept and build, with AI-assisted development",
  order: -2,
  status: "live",
  stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  cover,
  preview: { kind: "screenshot", image: cover },
  links: [
    { label: "Instagram", href: "https://www.instagram.com/iskcondurgapurofficial/", kind: "external" },
    { label: "YouTube", href: "https://www.youtube.com/@iskcondurgapurofficial957", kind: "external" },
    { label: "Facebook", href: "https://www.facebook.com/IskconDurgapur", kind: "external" },
  ],
  images: [
    img("visitor", "Three phone screens: rating a stall with stars, the finished form with a name, and the thank-you page with the visitor's own rating.", "The visitor's side: rate, send, done. Sample data."),
    img("explore", "Three phone screens: temple activities to join, seva projects, and enquiries for birthdays, weddings and other occasions.", "After rating, visitors can join activities, seva projects or ask about an event."),
    img("dashboard", "The organisers' overview with total reviews, people, average rating, social visits, reviews on each day and busy hours.", "The organisers' overview. All numbers here are invented sample data."),
  ],
  credits: [{ name: "ISKCON Durgapur", role: "Festival and organisers" }],
  caseStudy: {
    overview:
      "The Prasadam Festival runs for ten days with 19 food stalls. Each stall has a QR stand. A visitor scans it, taps the stars and is done, with no app and no sign-in. The organisers see the feedback on their own dashboard and can print a report for the temple.",
    problem: "Paper feedback is slow to collect and hard to add up, and visitors leave without hearing about the temple's other activities.",
    flow: {
      lanes: [
        {
          label: "Visitor",
          note: "On any phone, nothing to install",
          steps: [
            { icon: "qr", title: "Scan", text: "Each stall has its own printed QR stand, which opens the rating page for that stall." },
            { icon: "star", title: "Rate", text: "Five quick ratings: taste, freshness, hygiene, quantity and service." },
            { icon: "share", title: "Connect", text: "The thank-you page leads to the temple's social pages, activities and seva projects." },
          ],
        },
        {
          label: "System",
          note: "Works in the background",
          steps: [
            { icon: "check", title: "Check", text: "One review per phone, stall and day. Unusual ones are marked for an organiser to look at." },
            { icon: "database", title: "Save", text: "Reviews are stored in PostgreSQL, and the database itself controls who can see what." },
            { icon: "privacy", title: "Protect", text: "Names and phone numbers are deleted 90 days after the festival." },
          ],
        },
        {
          label: "Organisers",
          note: "On phone, tablet or laptop",
          steps: [
            { icon: "dashboard", title: "Follow", text: "Reviews, busy hours and social visits appear on the dashboard within seconds." },
            { icon: "call", title: "Respond", text: "They read the comments and can call visitors who chose to leave a number." },
            { icon: "report", title: "Report", text: "One button makes a PDF report of the whole festival." },
          ],
        },
      ],
      loop: "If the internet fails, visitors can use paper cards, and the organisers enter them later.",
    },
    technologies: ["Neon (database hosting)", "Vercel (hosting)", "pdf-lib (reports and QR stands)", "Vitest (tests)"],
    challenges: [
      { challenge: "Many visitors send feedback at the same moment.", solution: "The server only stores the review at that moment and does the heavier work later. If a phone gets no answer, the form tries again and the review still counts once." },
      { challenge: "Visitors are busy eating and have little time.", solution: "The page moves to the next question by itself, and only a name is needed. The phone number and message are optional." },
    ],
    output: [
      { label: "Festival", value: "25 December 2026 to 3 January 2027" },
      { label: "Stalls", value: "19 at launch" },
      { label: "Print", value: "QR stands and PDF report" },
    ],
  },
};
export default project;
