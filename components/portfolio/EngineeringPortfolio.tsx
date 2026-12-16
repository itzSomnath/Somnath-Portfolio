import Link from "next/link";
import { getDiscipline, categoryLabel } from "@/content/disciplines";
import { getProjectsByDiscipline, projectHref, projectYear } from "@/lib/projects";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { StatusBadge } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";
import { DisciplineIntro } from "./PageIntro";

/**
 * Engineering (Part 09): an indexed technical archive that reads like a project
 * register — No., project, type, technologies, year, status. Hover/focus reveals a
 * small project image on desktop; touch devices show it inline.
 */
export function EngineeringPortfolio() {
  const d = getDiscipline("engineering")!;
  const list = getProjectsByDiscipline("engineering");
  return (
    <>
      <DisciplineIntro d={d} />
      <section aria-labelledby="register-title" className="container-site pb-[var(--section)]">
        <h2 id="register-title" className="sr-only">Project register</h2>
        {/* Desktop/tablet table */}
        <table className="hidden w-full border-collapse text-left md:table">
          <thead>
            <tr className="t-eyebrow border-b border-ink text-ink-2">
              <th scope="col" className="w-16 py-4 font-semibold">No.</th>
              <th scope="col" className="py-4 font-semibold">Project</th>
              <th scope="col" className="py-4 font-semibold">Type</th>
              <th scope="col" className="py-4 font-semibold">Technologies</th>
              <th scope="col" className="w-24 py-4 font-semibold">Year</th>
              <th scope="col" className="w-36 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={p.slug} className="group relative border-b border-line transition-colors hover:bg-surface focus-within:bg-surface">
                <td className="py-5 align-top font-display text-xl italic text-accent-text">{String(i + 1).padStart(2, "0")}</td>
                <td className="py-5 pr-6 align-top">
                  <Link href={projectHref(p)} className="font-semibold after:absolute after:inset-0 after:content-['']">
                    <span className="link-draw">{p.title}</span>
                  </Link>
                  {p.sample && <span className="t-caption block">Sample Project</span>}
                  {/* Hover preview */}
                  <span aria-hidden="true" className="pointer-events-none absolute right-40 top-1/2 z-10 hidden w-44 -translate-y-1/2 border border-line bg-surface p-1 opacity-0 shadow-lift transition-opacity duration-[250ms] group-focus-within:opacity-100 group-hover:opacity-100 lg:block">
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <ResponsiveImage media={p.cover} sizes="176px" fill decorative />
                    </span>
                  </span>
                </td>
                <td className="py-5 pr-6 align-top text-ink-2">{categoryLabel("engineering", p.category)}</td>
                <td className="py-5 pr-6 align-top text-ink-2"><EditText text={p.caseStudy?.technologies?.join(", ") ?? "[EDIT components]"} /></td>
                <td className="py-5 align-top tabular-nums text-ink-2"><EditText text={projectYear(p)} /></td>
                <td className="py-5 align-top">{p.status && <StatusBadge status={p.status} />}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile: register as a list with inline thumbnails */}
        <ol className="divide-y divide-line border-y border-line md:hidden">
          {list.map((p, i) => (
            <li key={p.slug}>
              <Link href={projectHref(p)} className="flex gap-4 py-5">
                <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={p.cover} sizes="96px" fill decorative />
                </span>
                <span className="min-w-0">
                  <span className="t-eyebrow block text-accent-text">
                    {String(i + 1).padStart(2, "0")} · {categoryLabel("engineering", p.category)} · <EditText text={projectYear(p)} />
                  </span>
                  <span className="mt-1 block font-semibold">{p.title}</span>
                  {p.status && <span className="mt-2 block"><StatusBadge status={p.status} /></span>}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
