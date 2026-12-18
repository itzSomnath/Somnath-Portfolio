/**
 * Studios and organisations Somnath has edited for. Logos are their Instagram profile
 * pictures, used only to identify them. Leave `instagram` empty until the handle is confirmed.
 */
export type Collaborator = {
  name: string;
  what: string;
  instagram?: string;
  logo?: string;
};

export const collaborators: Collaborator[] = [
  { name: "Velora Visuals", what: "Wedding & events studio", instagram: "the_velora_visuals", logo: "/images/logos/velora-visuals.webp" },
  { name: "Success Moment", what: "Pre-wedding & maternity films" },
  { name: "Nagorik Adda", what: "Podcast" },
  { name: "ISKCON Durgapur", what: "Temple festivals & spiritual films", instagram: "iskcondurgapurofficial", logo: "/images/logos/iskcon-durgapur.webp" },
];
