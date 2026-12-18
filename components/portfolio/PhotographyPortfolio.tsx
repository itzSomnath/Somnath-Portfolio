import { getDiscipline } from "@/content/disciplines";
import { getProjectsByDiscipline } from "@/lib/projects";
import { Gallery, type GalleryImage } from "@/components/media/Gallery";
import { DisciplineIntro } from "./PageIntro";

/**
 * Photo Edit and Photography: every photograph of the discipline in ONE gallery —
 * no series banners, filters or sub-sections (owner's choice, 18 Dec 2026).
 * Credits are gathered from the series and shown once above the gallery.
 */
export function PhotographyPortfolio({ discipline = "photography" }: { discipline?: "photography" | "photo-editing" }) {
  const d = getDiscipline(discipline)!;
  const series = getProjectsByDiscipline(discipline);
  const images: GalleryImage[] = series.flatMap((s) => (s.images ?? []).map((im) => ({ ...im, series: s.title })));

  const credits = new Map<string, { role: string; name: string; href?: string }>();
  for (const s of series) for (const c of s.credits ?? []) credits.set(c.role + c.name, c);

  return (
    <>
      <DisciplineIntro d={d} />
      <div className="container-site pb-[var(--section)]">
        {credits.size > 0 && (
          <dl className="flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
            {[...credits.values()].map((c) => (
              <div key={c.role + c.name}>
                <dt className="text-[0.8125rem] text-ink-2">{c.role}</dt>
                <dd className="font-semibold">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                      {c.name} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    c.name
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <h2 className="sr-only">All photographs</h2>
        <div className="mt-10">
          <Gallery images={images} title={d.title} />
        </div>
      </div>
    </>
  );
}
