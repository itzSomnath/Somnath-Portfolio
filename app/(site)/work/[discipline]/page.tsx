import { notFound } from "next/navigation";
import { disciplines, getDiscipline } from "@/content/disciplines";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { VisualEditingPortfolio } from "@/components/portfolio/VisualEditingPortfolio";
import { PhotographyPortfolio } from "@/components/portfolio/PhotographyPortfolio";
import { EngineeringPortfolio } from "@/components/portfolio/EngineeringPortfolio";
import { CodingPortfolio } from "@/components/portfolio/CodingPortfolio";

export function generateStaticParams() {
  return disciplines.map((d) => ({ discipline: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[discipline]">) {
  const { discipline } = await params;
  const d = getDiscipline(discipline);
  if (!d) return {};
  return pageMetadata({ title: `${d.title} — Portfolio`, description: `${d.tagline} ${d.intro}`, path: `/work/${d.id}` });
}

export default async function DisciplinePage({ params }: PageProps<"/work/[discipline]">) {
  const { discipline } = await params;
  const d = getDiscipline(discipline);
  if (!d) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }, { name: d.title, path: `/work/${d.id}` }])} />
      {d.id === "visual-editing" && <VisualEditingPortfolio />}
      {d.id === "photography" && <PhotographyPortfolio />}
      {d.id === "engineering" && <EngineeringPortfolio />}
      {d.id === "coding" && <CodingPortfolio />}
    </>
  );
}
