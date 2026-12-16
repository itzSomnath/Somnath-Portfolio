import { notFound } from "next/navigation";
import { getDiscipline } from "@/content/disciplines";
import { getProject, getProjects, projectHref } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, projectSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { CaseStudy } from "@/components/project/CaseStudy";

export function generateStaticParams() {
  return getProjects().map((p) => ({ discipline: p.discipline, slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[discipline]/[slug]">) {
  const { discipline, slug } = await params;
  const p = getProject(discipline, slug);
  if (!p) return {};
  const d = getDiscipline(p.discipline)!;
  // Title pattern (Part 20): {Project title} — {Discipline} | Somnath
  const meta = pageMetadata({ title: `${p.title} — ${d.title}`, description: p.summary, path: projectHref(p), type: "article" });
  // Sample Projects are placeholders: visible on the site, never indexed.
  return p.sample ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function ProjectPage({ params }: PageProps<"/work/[discipline]/[slug]">) {
  const { discipline, slug } = await params;
  const p = getProject(discipline, slug);
  if (!p) notFound();
  const d = getDiscipline(p.discipline)!;
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Work", path: "/work" },
          { name: d.title, path: `/work/${d.id}` },
          { name: p.title, path: projectHref(p) },
        ])}
      />
      <JsonLd data={projectSchema(p)} />
      <CaseStudy project={p} />
    </>
  );
}
