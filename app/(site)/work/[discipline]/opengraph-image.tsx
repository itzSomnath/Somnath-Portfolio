import { renderOg, OG_SIZE } from "@/lib/og";
import { disciplines, getDiscipline } from "@/content/disciplines";
import { siteMedia } from "@/content/site-media";

export const alt = "Portfolio preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return disciplines.map((d) => ({ discipline: d.id }));
}

export default async function Image({ params }: { params: Promise<{ discipline: string }> }) {
  const { discipline } = await params;
  const d = getDiscipline(discipline)!;
  return renderOg({ eyebrow: `${d.number} · Portfolio`, title: d.title, footer: d.tagline, image: siteMedia.disciplines[d.id].src });
}
