import Link from "next/link";
import { getDiscipline } from "@/content/disciplines";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { Filterable } from "@/components/ui/Filters";
import { Gallery, type GalleryImage } from "@/components/media/Gallery";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ProjectCard } from "@/components/project/ProjectCard";
import { DisciplineIntro } from "./PageIntro";
import { countBy } from "./VisualEditingPortfolio";

/**
 * Photography (Part 08): featured series banner (21:9; 4:5 on mobile), then an
 * asymmetric editorial grid in a curated order. Captions: subject, place, year.
 */
export function PhotographyPortfolio({ discipline = "photography" }: { discipline?: "photography" | "photo-editing" }) {
  const d = getDiscipline(discipline)!;
  const series = getProjectsByDiscipline(discipline);
  const featured = series.find((s) => s.featured) ?? series[0];
  const images: GalleryImage[] = series.flatMap((s) => (s.images ?? []).slice(0, 6).map((im) => ({ ...im, category: s.category, series: s.title })));
  const counts = countBy(series);

  return (
    <>
      <DisciplineIntro d={d} />
      <div className="container-site pb-[var(--section)]">
        {featured && (
          <Link href={projectHref(featured)} className="group mb-16 block lg:mb-24" aria-label={`Featured series: ${featured.title}`}>
            <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt sm:aspect-[21/9]">
              <ResponsiveImage media={featured.cover} sizes="(min-width:1280px) 1280px, 100vw" fill preload className="transition-transform duration-[450ms] ease-brand group-hover:scale-[1.03]" />
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 font-semibold">
              <span className="t-eyebrow text-accent-text">Featured</span>
              <span className="link-draw">{featured.title}</span>
              <span aria-hidden="true">→</span>
            </p>
          </Link>
        )}

        <Filterable categories={d.categories} counts={counts} label="Filter photographs">
          <h2 className="sr-only">Gallery</h2>
          <div className="mt-10">
            <Gallery images={images} title={d.title} filterable />
          </div>
        </Filterable>

        <section aria-labelledby="series-title" className="mt-20 lg:mt-28">
          <h2 id="series-title" className="t-h2">All series</h2>
          <span className="gold-rule mt-5" aria-hidden="true" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {series.map((s, i) => (
              <li key={s.slug}>
                <ProjectCard project={s} index={i} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
