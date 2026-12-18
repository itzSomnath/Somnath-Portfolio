import type { ProjectInput } from "../../schema";

/**
 * Real photos from the owner's "Edit" folder. Photos clicked by Gopal Das (instagram.com/yourr.gopal_), edited by Somnath — as stated by the owner, 18 Dec 2026.
 * Captions describe only what is visible. Date: camera capture date. See docs/permissions-log.md.
 */
const project: ProjectInput = {
  slug: "photo-kolkata-nights",
  title: "Kolkata — Ghats, Lanes and Lights",
  summary: "Aarti on the ghat, tea stalls, old mansions and festival lights: the city around Durga Puja, shot by Gopal Das and edited by me.",
  discipline: "visual-editing",
  category: "photo-editing",
  date: "2026-10-07",
  featured: false,
  order: 16,
  role: "Photo editing",
  cover: { src: "/images/visual-editing/photo-kolkata-nights/01.webp", alt: "Priests in saffron perform an evening aarti beside lit arches on the riverbank.", w: 2560, h: 1707, focal: "50% 50%" },
  images: [
    { src: "/images/visual-editing/photo-kolkata-nights/01.webp", alt: "Priests in saffron perform an evening aarti beside lit arches on the riverbank.", caption: "Evening aarti on the river — fire, saffron and lit arches.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/02.webp", alt: "A black-and-white photo of an old sadhu with beads bending down at night.", caption: "A sadhu's quiet offering on an empty festival ground.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/03.webp", alt: "A dog sits on the pavement in front of an orange balustrade.", caption: "A watchman of the riverside, posing like he owns it.", w: 1707, h: 2560 },
    { src: "/images/visual-editing/photo-kolkata-nights/04.webp", alt: "A black-and-white portrait of a tea seller pouring tea.", caption: "Cha, poured the way it has been for years.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/05.webp", alt: "Boats lit in pink and blue line the river at night with a bridge behind.", caption: "Glowing boats wait on the river under the bridge lights.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/06.webp", alt: "An orange-lit colonnade of tall columns at night.", caption: "A corridor of old columns, glowing orange at night.", w: 1707, h: 2560 },
    { src: "/images/visual-editing/photo-kolkata-nights/07.webp", alt: "An orange-lit colonial pavilion at night.", caption: "A colonial pavilion keeps its glow long after sunset.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/08.webp", alt: "A black-and-white photo of a priest raising a flaming lamp during aarti.", caption: "The lamp rises — aarti in black and white.", w: 1707, h: 2560 },
    { src: "/images/visual-editing/photo-kolkata-nights/09.webp", alt: "A black-and-white tea stall with two bright bulbs and stacks of clay cups.", caption: "Two bulbs, a stack of clay cups and a long night ahead.", w: 2560, h: 1706 },
    { src: "/images/visual-editing/photo-kolkata-nights/10.webp", alt: "Car light trails sweep under festival lights at a road crossing.", caption: "Puja traffic turned into streaks of light.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/11.webp", alt: "A cyclist rides under a red-lit festival gate at night.", caption: "A cyclist rides home under the festival gate.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/12.webp", alt: "Rowing boats tied in a row along a lakeside path, in black and white.", caption: "Boats at rest along the lake, the city on the far shore.", w: 1707, h: 2560 },
    { src: "/images/visual-editing/photo-kolkata-nights/13.webp", alt: "Two pedal boats with families on a lake, in black and white.", caption: "An afternoon on the lake.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/14.webp", alt: "A golden sculpture of a long-legged animal carrying riders, lit at night.", caption: "A golden folk sculpture standing guard at night.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/15.webp", alt: "A black-and-white street market lane with shoppers.", caption: "A market lane in the old city.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/16.webp", alt: "A black-and-white photo of an old crumbling mansion with arched windows.", caption: "An old mansion holding on to its arches.", w: 2560, h: 1707 },
    { src: "/images/visual-editing/photo-kolkata-nights/17.webp", alt: "A narrow black-and-white alley between old buildings.", caption: "The narrow lanes where the city keeps its secrets.", w: 1707, h: 2560 },
  ],
  links: [{ label: "Gopal Das on Instagram", href: "https://www.instagram.com/yourr.gopal_", kind: "external" }],
  credits: [{ name: "Gopal Das", role: "Photo click by", href: "https://www.instagram.com/yourr.gopal_" }, { name: "Somnath Low", role: "Edited by" }],
  caseStudy: {
    overview: "The city around the festival: evening aarti on the river, tea sellers and street stalls, lakeside afternoons, crumbling mansions and roads lit for the Pujas. Some frames left in rich colour, others finished in black and white to hold the mood. Photos clicked by Gopal Das; edited by me.",
    output: [{ label: "Photos", value: "17-frame selection" }, { label: "Photo click by", value: "Gopal Das" }, { label: "Edited by", value: "Somnath" }],
  },
};
export default project;
