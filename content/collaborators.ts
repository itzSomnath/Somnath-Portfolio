/**
 * Studios and organisations Somnath has edited for, in the order he chose. Logos come from
 * their Instagram profiles or were supplied by Somnath (ISKCON Durgapur, Nagorik Adda) and are
 * used only to identify them. Pages show as platform icons.
 */
export type Collaborator = {
  name: string;
  what: string;
  logo?: string;
  instagram?: string;
  /** Extra official pages, shown as icons after Instagram */
  links?: { kind: "youtube" | "facebook"; href: string }[];
};

export const collaborators: Collaborator[] = [
  {
    name: "ISKCON Durgapur",
    what: "Temple festivals & spiritual films",
    instagram: "iskcondurgapurofficial",
    logo: "/images/logos/iskcon-durgapur-logo.webp",
    links: [
      { kind: "youtube", href: "https://www.youtube.com/@iskcondurgapurofficial957" },
      { kind: "facebook", href: "https://www.facebook.com/IskconDurgapur" },
    ],
  },
  { name: "Velora Visuals", what: "Wedding, events & visual productions", instagram: "the_velora_visuals", logo: "/images/logos/velora-visuals.webp" },
  { name: "Success Moment", what: "Pre-wedding & maternity films", instagram: "successmoment7777", logo: "/images/logos/success-moment.webp" },
  { name: "Nagorik Adda", what: "Podcast video production", logo: "/images/logos/nagorik-adda.webp" },
];
