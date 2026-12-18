/**
 * Studios and organisations Somnath has edited for, in the order he chose. Logos come from
 * their Instagram profiles or were supplied by Somnath (ISKCON Durgapur, Nagorik Adda) and are
 * used only to identify them. `links`: the first is the main one (Instagram, shown as @handle).
 */
export type Collaborator = {
  name: string;
  what: string;
  logo?: string;
  instagram?: string;
  /** Extra official pages, shown after Instagram */
  links?: { label: string; href: string }[];
};

export const collaborators: Collaborator[] = [
  {
    name: "ISKCON Durgapur",
    what: "Temple festivals & spiritual films",
    instagram: "iskcondurgapurofficial",
    logo: "/images/logos/iskcon-durgapur-logo.webp",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@iskcondurgapurofficial957" },
      { label: "Facebook", href: "https://www.facebook.com/IskconDurgapur" },
    ],
  },
  { name: "Velora Visuals", what: "Wedding & events studio", instagram: "the_velora_visuals", logo: "/images/logos/velora-visuals.webp" },
  { name: "Success Moment", what: "Pre-wedding & maternity films", instagram: "successmoment7777", logo: "/images/logos/success-moment.webp" },
  { name: "Nagorik Adda", what: "Podcast", logo: "/images/logos/nagorik-adda.webp" },
];
