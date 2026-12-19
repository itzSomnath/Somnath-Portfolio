import { stripEdits } from "@/lib/edit";
import { sampleImage } from "./media";

/**
 * The three supplied photographs (Part 04) + discipline imagery for the homepage.
 * Placeholders until the real files arrive — crops and focal points are final.
 *
 * Slot 1 Hero portrait   4:5 desktop / 3:4 mobile · focal 52% 34% · master ≥ 2400×3000
 * Slot 2 About portrait  3:4 · focal centred · master ≥ 1800×2400
 * Slot 3 Profile image   1:1 · circle-safe, face ≤ 60% of width · master ≥ 1200×1200
 * Slot 4 CV passport     35×45 mm (7:9) — embedded in the PDF only (content/cv.ts)
 * Slot 5 Editorial band  16:9 desktop / 1:1 mobile · master ≥ 3200×1800
 */
export const siteMedia = stripEdits({
  // Photograph 1 (real) — crops made by `npm run media:crops` from media-masters/amar-chobi/hero.jpg
  hero: { src: "/images/site/portrait-4x5.webp", alt: "Portrait of Somnath in a blue embroidered kurta, standing against a dark background.", w: 2048, h: 2560, focal: "52% 36%" },
  heroMobile: { src: "/images/site/portrait-3x4.webp", alt: "Portrait of Somnath in a blue embroidered kurta, standing against a dark background.", w: 1920, h: 2560, focal: "52% 36%" },
  // Photograph 1 again (3:4) until a separate About photograph is supplied.
  about: { src: "/images/site/portrait-3x4.webp", alt: "Portrait of Somnath in a blue embroidered kurta, standing against a dark background.", w: 1920, h: 2560, focal: "52% 36%" },
  profile: sampleImage("profile-1x1", 800, 800, "PROFILE · 1:1 · Photograph 3", "Somnath, headshot."),
  // Editorial band (real) — from media-masters/amar-chobi/band.jpg (1920×1080 master)
  band: { src: "/images/site/band-16x9.webp", alt: "Misty mountain valley at sunrise, a backpack resting on a rock, with the word “Travel” written across the sky.", w: 1920, h: 1080, focal: "50% 50%" },
  bandMobile: { src: "/images/site/band-1x1.webp", alt: "Misty mountain valley at sunrise, a backpack resting on a rock, with the word “Travel” written across the sky.", w: 1080, h: 1080, focal: "50% 50%" },
  disciplines: {
    // Real (from media-masters/amar-chobi/card-visual-edit-v2.webp; 3:2 master mirror-extended to 4:3 so the side icons stay whole)
    "visual-editing": { src: "/images/site/card-visual-edit-v2-4x3.webp", alt: "Visual Edit title card: a film clapperboard above the words Visual Edit in brown and gold lettering, with video, cut, sliders, effects, text, layers, audio and image icons on a warm cream background with leaf shadows.", w: 900, h: 675, focal: "50% 50%" },
    // Real (from media-masters/amar-chobi/card-photo-edit.jpg; 3:2 master mirror-extended to 4:3 so the side icons stay whole)
    "photo-editing": { src: "/images/site/card-photo-edit-v2-4x3.webp", alt: "Photo Edit title card: a camera aperture above the words Photo Edit in brown lettering, with camera, image, brightness, colour, sliders and crop icons on a warm cream background with leaf shadows.", w: 900, h: 675, focal: "50% 50%" },
    // Real (from media-masters/amar-chobi/card-photography-v2.png; 3:2 master mirror-extended to 4:3 so the side icons stay whole)
    photography: { src: "/images/site/card-photography-v2-4x3.webp", alt: "Photography title card: a camera aperture above the word Photography in brown and gold lettering, with camera, image, brightness, colour, sliders and crop icons on a warm cream background with leaf shadows.", w: 900, h: 675, focal: "50% 50%" },
    // Real (from media-masters/amar-chobi/card-coding-v2.png; 3:2 master mirror-extended to 4:3 so the side icons stay whole)
    coding: { src: "/images/site/card-coding-v2-4x3.webp", alt: "Coding Project title card: a code icon above the words Coding Project in brown and gold lettering, with laptop, terminal, database, git, GitHub, cloud, server and settings icons on a warm cream background with leaf shadows.", w: 900, h: 675, focal: "50% 50%" },
  },
});
