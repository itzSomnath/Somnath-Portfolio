import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container, Section, Eyebrow, SectionNumber, Heading, TagList, StatusBadge, SampleBadge, MetaItem } from "@/components/ui/Primitives";
import { ButtonLink, Button } from "@/components/ui/Button";
import { EditText } from "@/components/ui/EditText";
import { ProjectCard } from "@/components/project/ProjectCard";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { Gallery } from "@/components/media/Gallery";
import { getProjects, getProjectsByDiscipline } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Component library",
  robots: { index: false, follow: false },
};

const swatches = [
  ["surface", "#FFFFFF", "Porcelain White"],
  ["bg", "#F7F4ED", "Warm Cream"],
  ["bg-alt", "#EEE8DC", "Vanilla Ivory"],
  ["accent", "#B99B70", "Champagne Gold"],
  ["olive", "#898875", "Muted Olive"],
  ["ink", "#302F2B", "Warm Graphite"],
  ["taupe", "#A49A89", "Soft Taupe"],
  ["line", "#E5DED2", "Border Beige"],
  ["ink-2", "#676659", "Deep Olive (text-2)"],
  ["accent-text", "#73644D", "Antique Gold (text)"],
] as const;

/**
 * Internal component showcase (Phase 04/05) — every token and component in one place,
 * for visual QA. noindex, disallowed in robots.txt, excluded from the sitemap.
 */
export default function ComponentsPage() {
  // Internal design reference: available locally and on previews, never on the live site.
  if (process.env.VERCEL_ENV === "production") notFound();
  const projects = getProjects();
  const reel = projects.find((p) => p.video?.src && p.video.aspect === "9:16");
  const featured = projects.find((p) => p.video?.src && p.video.aspect === "16:9");
  const photos = getProjectsByDiscipline("photography")
    .flatMap((p) => (p.images ?? []).slice(0, 2).map((m) => ({ ...m, category: p.category, series: p.title })))
    .slice(0, 8);

  return (
    <>
      <Section>
        <Container>
          <Heading as="h1" eyebrow="Internal · not indexed">
            Component library
          </Heading>
          <p className="t-lede mt-6 max-w-[60ch] text-ink-2">Design tokens and components from the blueprint (Parts 02, 05, 07), rendered from production code.</p>
        </Container>
      </Section>

      <Section tone="white" labelledBy="colours">
        <Container>
          <Heading id="colours">Colour</Heading>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {swatches.map(([token, hex, name]) => (
              <li key={token} className="border border-line">
                <div className="h-20" style={{ background: hex }} />
                <div className="p-3 text-[0.8125rem]">
                  <p className="font-semibold">{name}</p>
                  <p className="text-ink-2">
                    {hex} · <code>{token}</code>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="type">
        <Container>
          <Heading id="type">Typography</Heading>
          <div className="mt-10 space-y-6">
            <p className="t-hero">Hero 104</p>
            <p className="t-h1">Heading 1 · 72</p>
            <p className="t-h2">Heading 2 · 48</p>
            <p className="t-h3">Heading 3 · 32</p>
            <p className="t-h4">Heading 4 · 20 Manrope</p>
            <p className="t-lede max-w-[60ch]">Lede — a short paragraph that opens a page or section, Manrope 400 at 20px.</p>
            <p className="t-body max-w-[68ch]">Body — set at 17px with a 1.65 line height and a 68 character measure so long case studies stay easy to read.</p>
            <p className="t-caption text-ink-2">Caption — 13px, Deep Olive</p>
            <p className="t-nav">Navigation</p>
            <p className="t-button">Button label</p>
            <Eyebrow>Eyebrow label</Eyebrow>
            <SectionNumber n="01" />
            <p>
              Placeholder rendering: <EditText text="Client name [EDIT]" />
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="controls">
        <Container>
          <Heading id="controls">Buttons, tags & badges</Heading>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/work">Primary</ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              Secondary
            </ButtonLink>
            <ButtonLink href="/work" variant="text" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
              Text link
            </ButtonLink>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <StatusBadge status="live" />
            <StatusBadge status="in-progress" />
            <StatusBadge status="completed" />
            <StatusBadge status="archived" />
            <SampleBadge />
          </div>
          <div className="mt-8">
            <TagList label="Example stack" items={["Next.js", "TypeScript", "Tailwind CSS", "Figma"]} />
          </div>
          <dl className="mt-8 grid max-w-xl grid-cols-2 gap-6">
            <MetaItem label="Role" value="Editor & colourist" />
            <MetaItem label="Year" value="2026" />
          </dl>
        </Container>
      </Section>

      <Section labelledBy="cards">
        <Container>
          <Heading id="cards">Project cards</Heading>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} sizes="(min-width: 768px) 33vw, 100vw" />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="video">
        <Container>
          <Heading id="video">Video</Heading>
          <VideoManagerProvider>
            <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-start">
              {featured?.video && <VideoPlayer video={featured.video} title={featured.title} posterSizes="(min-width: 1024px) 66vw, 100vw" />}
              {reel?.video && <VideoPlayer video={reel.video} title={reel.title} variant="reel" mode="hover" posterSizes="(min-width: 1024px) 33vw, 100vw" />}
            </div>
          </VideoManagerProvider>
        </Container>
      </Section>

      <Section labelledBy="gallery">
        <Container>
          <Heading id="gallery">Gallery & lightbox</Heading>
          <div className="mt-10">
            <Gallery images={photos} title="Sample gallery" pageSize={8} />
          </div>
        </Container>
      </Section>
    </>
  );
}
