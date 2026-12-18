/** About page copy, in Somnath's own words (supplied 18 Dec 2026). */

export const about = {
  heading: "Hello, I’m Somnath.",
  intro: [
    "I’m an engineering student, developer, photographer and visual editor based in Durgapur, West Bengal, India.",
    "I enjoy working at the intersection of creativity and technology — building digital experiences through code, capturing moments through photography, and transforming raw footage and images into meaningful visual stories.",
    "Currently, I work with ISKCON Durgapur as a Photographer and Video Editor, contributing to festival coverage, devotional visuals and creative projects.",
  ],
  introCloser: "For me, creativity isn’t limited to one medium. It can be expressed through a line of code, a photograph, or a carefully edited frame.",

  identity: {
    title: "One identity. Multiple disciplines.",
    lede: "My journey brings together two worlds that often seem different but share the same foundation: imagination and problem-solving.",
    body: [
      "Engineering has taught me to think logically, approach challenges systematically and understand how things work. Photography has taught me to observe details, find beauty in ordinary moments and see stories through a different perspective.",
      "Video and photo editing allow me to shape those moments into something meaningful, while coding gives me the freedom to turn ideas into interactive experiences.",
    ],
    quote: "I see these disciplines not as separate careers, but as different ways of expressing the same curiosity.",
  },

  /** Keyed by discipline id so each card links to its work. */
  whatIDo: [
    {
      id: "coding",
      title: "Coding & Development",
      body: [
        "I enjoy experimenting with code and building interactive digital experiences. My interests include web development, creative coding, simulations, animations and small software projects.",
        "I believe the best way to learn technology is to build something with it.",
      ],
    },
    {
      id: "visual-editing",
      title: "Video Editing & Visual Storytelling",
      body: [
        "I work on short-form reels, cinematic edits, event films, pre-wedding videos and long-form visual content.",
        "My editing approach focuses on storytelling, rhythm, music, clean transitions and thoughtful colour grading — making every frame contribute to the overall experience.",
      ],
    },
    {
      id: "photo-editing",
      title: "Photo Editing",
      body: [
        "I enjoy transforming photographs through colour correction, retouching and visual refinement.",
        "Whether it’s a festival photograph, a street scene or a portrait, I aim to preserve the original moment while enhancing its visual character.",
      ],
    },
    {
      id: "photography",
      title: "Photography",
      body: [
        "Photography allows me to observe and capture moments that might otherwise pass unnoticed.",
        "I particularly enjoy documenting festivals, devotional celebrations, architecture, people and everyday surroundings.",
      ],
    },
  ],

  philosophy: {
    title: "Every frame has a purpose. Every detail matters.",
    lede: "I believe good creative work is not always about adding more. Sometimes, it’s about knowing what to keep, what to remove and when to let a moment speak for itself.",
    values: [
      { label: "In editing", text: "Clarity over clutter, storytelling over unnecessary effects and consistency over trends." },
      { label: "In development", text: "Functionality, thoughtful design and attention to detail." },
      { label: "Across everything", text: "To make something meaningful, purposeful and well-crafted." },
    ],
  },

  role: {
    organisation: "ISKCON Durgapur",
    title: "Photographer & Video Editor · Part-time",
    when: "Present · alongside my B.Tech",
    text: "Working with the Live Department at ISKCON Durgapur, contributing to photography, festival documentation and video editing.",
    logo: "/images/logos/iskcon-durgapur-logo.webp",
  },
  collaborationNote: "Each collaboration gives me an opportunity to explore a different style of storytelling and creative execution.",

  tools: [
    { group: "Video editing", items: [{ name: "DaVinci Resolve", logo: "/images/logos/davinci-resolve.svg" }] },
    {
      group: "Photo editing",
      items: [
        { name: "Adobe Photoshop", logo: "/images/logos/photoshop.svg" },
        { name: "Adobe Lightroom", logo: "/images/logos/lightroom.svg" },
      ],
    },
    {
      group: "Development",
      items: [
        { name: "Next.js", logo: "/images/logos/nextjs.svg" },
        { name: "React", logo: "/images/logos/react.svg" },
        { name: "TypeScript", logo: "/images/logos/typescript.svg" },
        { name: "JavaScript", logo: "/images/logos/javascript.svg" },
        { name: "HTML & CSS", logo: "/images/logos/html5.svg", logo2: "/images/logos/css.svg" },
        { name: "Tailwind CSS", logo: "/images/logos/tailwindcss.svg" },
      ],
    },
  ] as { group: string; items: { name: string; logo: string; logo2?: string }[] }[],
  toolsNote: "I continuously explore new techniques, tools and technologies to improve the way I create and build.",

  beyond: [
    "I’m naturally curious about how things work and how ideas can become reality.",
    "I enjoy exploring new technologies, experimenting with creative coding, learning visual storytelling techniques and finding inspiration in everyday surroundings.",
    "I believe learning never really stops. Every project, experiment and collaboration offers something new to discover.",
  ],
  next: [
    "I’m always interested in meaningful projects, creative collaborations and opportunities to learn from new experiences.",
    "Whether it’s building a digital experience, editing a visual story or documenting a special moment, I’m open to ideas that challenge me to think differently and create something worthwhile.",
  ],
  cta: "Let’s create something meaningful together.",
};
