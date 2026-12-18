import { disciplines } from "@/content/disciplines";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { Filterable, FilterItem } from "@/components/ui/Filters";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { Collaborators } from "@/components/sections/Collaborators";

export const metadata = pageMetadata({
  title: "Work — Coding Projects, Video Editing & Photography",
  description: "Selected projects across four disciplines: coding projects, video editing, photo editing and photography.",
  path: "/work",
});

/** Work hub: one place to browse everything, filter by discipline (hash: #photography). */
export default function WorkPage() {
  const projects = getProjects();
  const counts = projects.reduce<Record<string, number>>((a, p) => ((a[p.discipline] = (a[p.discipline] ?? 0) + 1), a), {});
  return (
    <>
      <header className="container-site pb-10 pt-12 sm:pt-16">
        <Eyebrow>All projects · four disciplines</Eyebrow>
        <h1 className="t-h1 mt-4">Work</h1>
        <span className="gold-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6 text-ink-2">
          Code first, then video editing and photography — one continuous practice. Filter to one discipline or open its full portfolio.
        </p>
      </header>

      <div className="container-site pb-[var(--section)]">
        <Filterable categories={disciplines.map((d) => ({ id: d.id, label: `${d.number} ${d.shortTitle}` }))} counts={counts} label="Filter by discipline">
          {disciplines.map((d) => {
            const list = projects.filter((p) => p.discipline === d.id);
            return (
              <FilterItem key={d.id} category={d.id} className="mt-14 first-of-type:mt-10">
                <section aria-labelledby={`hub-${d.id}`}>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
                    <h2 id={`hub-${d.id}`} className="flex items-baseline gap-4">
                      <span aria-hidden="true" className="decor-num font-display text-4xl italic text-accent">{d.number}</span>
                      <span className="t-h2">{d.title}</span>
                    </h2>
                    <ButtonLink href={`/work/${d.id}`} variant="text" icon={<span aria-hidden="true">→</span>}>
                      Open portfolio<span className="sr-only">: {d.title}</span>
                    </ButtonLink>
                  </div>
                  <ul className={`mt-8 grid gap-6 sm:grid-cols-2 ${d.id === "visual-editing" ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                    {list.map((p, i) => (
                      <li key={p.slug}>
                        <ProjectCard project={p} index={i} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" ratio={d.id === "visual-editing" ? (p.video?.aspect === "9:16" ? "4 / 5" : "4 / 5") : undefined} />
                      </li>
                    ))}
                  </ul>
                </section>
              </FilterItem>
            );
          })}
        </Filterable>
        <Collaborators className="mt-20" />
      </div>
    </>
  );
}
