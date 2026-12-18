/**
 * Studios and organisations Somnath has edited for. Logos come from their Instagram profiles
 * or were supplied by Somnath (ISKCON Durgapur, Nagorik Adda), used only to identify them. Leave `instagram` empty until the handle is confirmed.
 */
export type Collaborator = {
  name: string;
  what: string;
  instagram?: string;
  logo?: string;
};

export const collaborators: Collaborator[] = [
  { name: "Velora Visuals", what: "Wedding & events studio", instagram: "the_velora_visuals", logo: "/images/logos/velora-visuals.webp" },
  { name: "Success Moment", what: "Pre-wedding & maternity films", instagram: "successmoment7777", logo: "/images/logos/success-moment.webp" },
  { name: "Nagorik Adda", what: "Podcast", logo: "/images/logos/nagorik-adda.webp" },
  { name: "ISKCON Durgapur", what: "Temple festivals & spiritual films", instagram: "iskcondurgapurofficial", logo: "/images/logos/iskcon-durgapur-logo.webp" },
];
