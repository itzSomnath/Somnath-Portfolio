import Link from "next/link";
import type { CSSProperties } from "react";
import { disciplines } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { Container, Eyebrow } from "@/components/ui/Primitives";

/**
 * The three disciplines as one compact section of cards — image, number, title, tagline,
 * three featured projects and a link to the full portfolio. Coding comes first and is
 * marked as the main focus (engineering student first). Stacks to one column on phones.
 */
export function Disciplines() {
  return (
    <section aria-labelledby="disciplines-title" className="section bg-bg">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" /> What I do
            </Eyebrow>
            <h2 id="disciplines-title" className="t-h1 mt-5">
              Three disciplines, <em className="font-medium">one practice.</em>
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {disciplines.map((d, i) => {
            const featured = getProjectsByDiscipline(d.id)
              .slice()
              .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
              .slice(0, 3);
            const main = i === 0;
            return (
              <article
                key={d.id}
                id={`discipline-${d.id}`}
                aria-labelledby={`discipline-title-${d.id}`}
                className={`group/card flex scroll-mt-28 flex-col overflow-hidden rounded-[1rem] border bg-surface transition-[border-color,box-shadow] duration-[250ms] hover:border-taupe hover:shadow-lift ${
                  main ? "border-accent/60 md:col-span-2 lg:col-span-1" : "border-line"
                }`}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              >
                <Link href={`/work/${d.id}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-bg-alt">
                  <ResponsiveImage
                    media={siteMedia.disciplines[d.id]}
                    sizes="(min-width:1440px) 480px, (min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    fill
                    decorative
                    className="transition-transform duration-[450ms] group-hover/card:scale-[1.03]"
                  />
                  {main && (
                    <span className="t-eyebrow absolute left-4 top-4 rounded-control bg-ink px-3 py-2 text-white">Main focus</span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col px-6 pb-6 pt-7 lg:px-8 lg:pb-8 lg:pt-8">
                  <div className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="decor-num font-display text-5xl italic leading-none text-accent">{d.number}</span>
                    <h3 id={`discipline-title-${d.id}`} className="t-h2 text-[clamp(1.875rem,1.2rem+1.4vw,2.5rem)]">
                      <Link href={`/work/${d.id}`} className="link-draw">{d.title}</Link>
                    </h3>
                  </div>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{d.tagline}</p>

                  <ul className="mt-6 border-t border-line">
                    {featured.map((p) => (
                      <li key={p.slug} className="border-b border-line">
                        <Link href={projectHref(p)} className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[1rem] font-medium">
                          <span className="link-draw">{p.title}</span>
                          <span aria-hidden="true" className="text-ink-2 transition-transform duration-[250ms] group-hover:translate-x-1 group-hover:text-ink">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/work/${d.id}`} className="t-button mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-ink">
                    <span className="link-draw">View all</span> <span aria-hidden="true">→</span>
                    <span className="sr-only"> {d.title} projects</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
