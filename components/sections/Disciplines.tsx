import Link from "next/link";
import { disciplines } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Four-discipline showcase (Part 06): one shared layout, four images, alternating
 * left/right on alternating cream/white bands. Equal height, type and image size —
 * no discipline reads as secondary. Featured projects are three text rows.
 */
export function Disciplines() {
  return (
    <div>
      <h2 className="sr-only">The four disciplines</h2>
      {disciplines.map((d, i) => {
        const featured = getProjectsByDiscipline(d.id)
          .slice()
          .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
          .slice(0, 3);
        const flip = i % 2 === 1;
        return (
          <section
            key={d.id}
            id={`discipline-${d.id}`}
            aria-labelledby={`discipline-title-${d.id}`}
            className={`section ${flip ? "bg-surface" : "bg-bg"}`}
          >
            <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
              <div className={`lg:col-span-6 ${flip ? "lg:order-last lg:col-start-7" : ""}`}>
                <div className="relative overflow-hidden border border-line bg-bg-alt p-2" data-reveal="clip">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <ResponsiveImage media={siteMedia.disciplines[d.id]} sizes="(min-width:1024px) 640px, 100vw" fill />
                  </div>
                </div>
              </div>
              <div className={`lg:col-span-5 ${flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8"}`}>
                <div className="flex items-baseline gap-5">
                  <span aria-hidden="true" className="t-num" data-reveal>{d.number}</span>
                  <h3 id={`discipline-title-${d.id}`} className="t-h2" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                    {d.title}
                  </h3>
                </div>
                <p className="t-lede mt-5 text-ink-2" data-reveal style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
                  {d.tagline}
                </p>
                <ul className="mt-8 border-t border-line" data-reveal style={{ "--reveal-delay": "240ms" } as React.CSSProperties}>
                  {featured.map((p) => (
                    <li key={p.slug} className="border-b border-line">
                      <Link href={projectHref(p)} className="group flex min-h-14 items-center justify-between gap-4 py-3">
                        <span className="text-[1rem] font-medium">{p.title}</span>
                        <span className="t-button flex items-center gap-2 text-ink-2 group-hover:text-ink">
                          <span className="link-draw">View</span> <span aria-hidden="true">→</span>
                          <span className="sr-only"> {p.title}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/work/${d.id}`} variant="text" className="mt-6" icon={<span aria-hidden="true">→</span>}>
                  View all projects<span className="sr-only"> in {d.title}</span>
                </ButtonLink>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
