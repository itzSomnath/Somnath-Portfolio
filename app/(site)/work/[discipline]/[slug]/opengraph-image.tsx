import { renderOg, OG_SIZE } from "@/lib/og";
import { getProject, getProjects } from "@/lib/projects";
import { getDiscipline } from "@/content/disciplines";

export const alt = "Project preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ discipline: p.discipline, slug: p.slug }));
}

/** Per-project social preview: discipline + title + cover (generated). */
export default async function Image({ params }: { params: Promise<{ discipline: string; slug: string }> }) {
  const { discipline, slug } = await params;
  const p = getProject(discipline, slug);
  const d = getDiscipline(discipline);
  return renderOg({
    eyebrow: d ? `${d.number} · ${d.title}${p?.sample ? " · Sample Project" : ""}` : "Project",
    title: p?.title ?? "Project",
    footer: p ? p.summary.replace(/\s*\[EDIT[^\]]*\]/g, "").slice(0, 110) : "Creative & Technical Portfolio",
    image: p?.cover.src,
  });
}
