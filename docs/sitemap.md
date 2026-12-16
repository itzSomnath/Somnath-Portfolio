# Sitemap, slugs and content slots (Phase 02)

| URL | Purpose | Source of content | Indexed |
|---|---|---|---|
| `/` | Hero, philosophy, four disciplines, editorial band, selected work, contact CTA | `content/site.ts`, `content/site-media.ts`, featured projects | yes |
| `/work` | Index of the four disciplines | `content/disciplines.ts` | yes |
| `/work/visual-editing` | Featured video, reels wall (one muted autoplay at a time), long-form & photo editing | projects with `discipline: "visual-editing"` | yes |
| `/work/photography` | Series grid + masonry gallery + lightbox | `photography` projects (each = a series) | yes |
| `/work/engineering` | Indexed register (no., project, type, tech, year, status) | `engineering` projects | yes |
| `/work/coding` | Cards with click-to-load sandboxed previews | `coding` projects | yes |
| `/work/[discipline]/[slug]` | Case study (9-section template) + next project | one file per project | yes — Sample Projects are `noindex`, left out of the sitemap and get no project JSON-LD |
| `/about` | Story, journeys, interests, goals | `content/profile.ts` | yes |
| `/experience` | Timeline + skills with evidence links (no % bars) | `content/profile.ts` | yes |
| `/resume` | Creative / Technical CV download, on-page preview | `content/cv.ts` + profile + projects | yes |
| `/contact` | Enquiry form (`?type=video|photo|engineering|development|other`) | `content/site.ts` | yes |
| `/privacy` | Privacy notice | page file | yes |
| `/cv/print/[creative|technical]` | Print layout used to generate the PDFs | same as `/resume` | no |
| `/dev/components` | Internal component library | — | no |
| `/cv/somnath-cv-{creative,technical}.pdf` | Generated PDFs (`npm run build:cv`) | — | — |

## Filters (fixed categories, shared by URL hash, e.g. `/work/photography#festivals`)
- Visual editing: reels, shorts, cinematic, long-form, events, experiments, photo-editing
- Photography: portraits, events, festivals, documentary, cinematic, personal
- Engineering: technical, prototype, experiment
- Coding: web, software, apps, experiments, personal

Deep links: `/work/photography/<series>#04` opens photograph 4 in the lightbox.
Redirects: `/cv` → `/resume`, `/cv/somnath-cv.pdf` → creative PDF.
