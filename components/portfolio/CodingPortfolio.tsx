import Link from "next/link";
import { getDiscipline } from "@/content/disciplines";
import { site } from "@/content/site";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { Filterable, FilterItem } from "@/components/ui/Filters";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { StatusBadge, TagList } from "@/components/ui/Primitives";
import { ProjectLinks } from "@/components/project/ProjectLinks";
import { EditText } from "@/components/ui/EditText";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { DisciplineIntro } from "./PageIntro";
import { countBy } from "./VisualEditingPortfolio";

/**
 * Coding & Development (Part 10): professional, scannable, honest — stack, status
 * and links on every project; previews live inside each project page.
 * Pinned: 6 curated projects; the GitHub profile links to everything else.
 */
export function CodingPortfolio() {
  const d = getDiscipline("coding")!;
  const list = getProjectsByDiscipline("coding").slice(0, 6);
  const github = site.socials.find((s) => s.id === "github")?.href ?? "";
  return (
    <>
      <DisciplineIntro d={d} />
      <div className="container-site pb-[var(--section)]">
        <Filterable categories={d.categories} counts={countBy(list)} label="Filter coding projects">
          <ul className="mt-10 grid gap-6">
            {list.map((p) => (
              <FilterItem as="li" key={p.slug} category={p.category}>
                <article className="grid gap-6 rounded-card border border-line bg-surface p-4 transition-colors hover:border-taupe sm:p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
                  <Link href={projectHref(p)} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden border border-line bg-bg-alt">
                    <ResponsiveImage media={p.cover} sizes="(min-width:768px) 40vw, 100vw" fill decorative />
                  </Link>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-3">
                      {p.status && <StatusBadge status={p.status} />}
                      {p.sample && <span className="t-caption">Sample Project</span>}
                      {p.personal && <span className="t-caption">Personal</span>}
                    </div>
                    <h2 className="t-h3 mt-3">{p.title}</h2>
                    <p className="mt-2 text-ink-2"><EditText text={p.summary} /></p>
                    <div className="mt-5"><TagList items={p.stack} label={`${p.title} stack`} /></div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <ProjectLinks links={p.links} size="sm" />
                      <Link href={projectHref(p)} className="group t-button inline-flex min-h-11 items-center gap-2">
                        <span className="link-draw">Technical write-up</span> <span aria-hidden="true">→</span>
                        <span className="sr-only">: {p.title}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </FilterItem>
            ))}
          </ul>
        </Filterable>
        <p className="mt-12 text-ink-2">
          Everything else lives on{" "}
          <ExternalLink href={github} className="font-semibold text-accent-text underline underline-offset-4">
            GitHub
          </ExternalLink>
          {!github && <EditText text=" [EDIT: add your GitHub profile link]" />}.
        </p>
      </div>
    </>
  );
}
