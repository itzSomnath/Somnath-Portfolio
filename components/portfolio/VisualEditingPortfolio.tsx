import Link from "@/components/ui/Link";
import type { Project } from "@/content/schema";
import { getDiscipline } from "@/content/disciplines";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { isEmbedded, formatTime } from "@/lib/video";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedPlayer } from "@/components/media/EmbedPlayer";
import { FullVideoLink } from "@/components/media/FullVideoLink";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { Filterable, FilterItem } from "@/components/ui/Filters";
import { TagList } from "@/components/ui/Primitives";
import { ProjectLinks } from "@/components/project/ProjectLinks";
import { EditText } from "@/components/ui/EditText";
import { DisciplineIntro } from "./PageIntro";

/**
 * Edit (video portfolio): the same card list as the Coding page — preview on the left,
 * details on the right — ordered by `order` (spiritual films first) and filterable.
 * Previews are muted; the shared VideoManager plays only the one nearest the centre
 * (trailers self-hosted, long-form as a YouTube preview), never on Save-Data / reduced motion.
 */
export function VisualEditingPortfolio() {
  const d = getDiscipline("visual-editing")!;
  const list = getProjectsByDiscipline("visual-editing");
  const label = (id: string) => d.categories.find((c) => c.id === id)?.label;

  return (
    <>
      <DisciplineIntro d={d} />
      <div className="container-site pb-[var(--section)]">
        <VideoManagerProvider>
          <Filterable categories={d.categories} counts={countBy(list)} label="Filter edit work">
            <ul className="mt-10 grid gap-6">
              {list.map((p, i) => (
                <FilterItem as="li" key={p.slug} category={p.category}>
                  <article className="grid gap-6 rounded-card border border-line bg-surface p-4 transition-colors hover:border-taupe sm:p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
                    <Preview project={p} eager={i < 2} />
                    <div className="flex min-w-0 flex-col">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="t-eyebrow text-accent-text">{label(p.category)}</span>
                        <span className="t-caption">{facts(p).join(" · ")}</span>
                        {p.personal && <span className="t-caption">Personal</span>}
                      </div>
                      <h2 className="t-h3 mt-3">{p.title}</h2>
                      <p className="mt-2 text-ink-2"><EditText text={p.summary} /></p>
                      {p.credits?.length ? (
                        <div className="mt-5">
                          <TagList items={p.credits.map((c) => `${c.role} — ${c.name}`)} label={`${p.title} credits`} />
                        </div>
                      ) : null}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        {p.video?.src ? <FullVideoLink video={p.video} title={p.title} /> : <ProjectLinks links={p.links} size="sm" />}
                        <Link href={projectHref(p)} className="group t-button inline-flex min-h-11 items-center gap-2">
                          <span className="link-draw">Credits &amp; details</span> <span aria-hidden="true">→</span>
                          <span className="sr-only">: {p.title}</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </FilterItem>
              ))}
            </ul>
          </Filterable>
        </VideoManagerProvider>
      </div>
    </>
  );
}

/** Same 16:10 frame as a coding cover; vertical videos sit centred in it at full height. */
function Preview({ project: p, eager }: { project: Project; eager: boolean }) {
  const v = p.video;
  const tall = v?.aspect === "9:16";
  const sizes = tall ? "(min-width:768px) 220px, 60vw" : "(min-width:768px) 40vw, 100vw";
  const player = !v ? null : isEmbedded(v) ? (
    <EmbedPlayer video={v} title={p.title} mode="auto" posterSizes={sizes} eagerPoster={eager} hideLink />
  ) : v.src ? (
    <VideoPlayer video={v} title={p.title} mode="auto" variant={tall ? "reel" : "featured"} posterSizes={sizes} eagerPoster={eager} />
  ) : null;

  if (!player && tall && v?.externalUrl) {
    // A vertical video that cannot play here (e.g. the owner's YouTube blocks embedding):
    // show the whole 9:16 cover on a blurred frame and link straight to the video.
    return (
      <a href={v.externalUrl} target="_blank" rel="noopener noreferrer" className="group relative flex aspect-[16/10] justify-center self-start overflow-hidden border border-line bg-[#141311]">
        <span className="sr-only">{`${p.title} — ${v.externalLabel ?? "watch the video"} (opens in a new tab)`}</span>
        <div aria-hidden="true" className="absolute inset-0 scale-110 opacity-40 blur-2xl">
          <ResponsiveImage media={p.cover} sizes="200px" fill decorative />
        </div>
        <div className="relative h-full" style={{ aspectRatio: "9 / 16" }}>
          <ResponsiveImage media={p.cover} sizes={sizes} fill decorative preload={eager} />
          <span aria-hidden="true" className="absolute inset-x-2 bottom-3 whitespace-nowrap rounded-control bg-ink/80 px-2 py-2 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white transition-colors group-hover:bg-ink">
            {v.youtubeId || v.externalUrl?.includes("youtube.com") ? "YouTube" : "Watch"} ↗
          </span>
        </div>
      </a>
    );
  }
  if (!player) {
    return (
      <Link href={projectHref(p)} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden border border-line bg-bg-alt">
        <ResponsiveImage media={p.cover} sizes="(min-width:768px) 40vw, 100vw" fill decorative />
      </Link>
    );
  }
  if (!tall) return <div className="self-start overflow-hidden border border-line">{player}</div>;
  return (
    <div className="relative flex aspect-[16/10] justify-center self-start overflow-hidden border border-line bg-[#141311]">
      {/* soft blurred cover fills the frame behind the vertical video */}
      <div aria-hidden="true" className="absolute inset-0 scale-110 opacity-40 blur-2xl">
        <ResponsiveImage media={p.cover} sizes="200px" fill decorative />
      </div>
      <div className="relative h-full" style={{ aspectRatio: "9 / 16" }}>{player}</div>
    </div>
  );
}

function facts(p: Project) {
  const v = p.video;
  const out: string[] = [];
  if (v?.aspect) out.push(v.aspect === "9:16" ? "Vertical" : "Horizontal");
  if (v?.durationSec && !v.instagramId) out.push(formatTime(v.durationSec));
  if (v?.src && v.instagramId) out.push("10 s trailer");
  if (p.date) out.push(p.date.slice(0, 4));
  else if (v?.uploadDate) out.push(v.uploadDate.slice(0, 4));
  return out;
}

export function countBy(list: Project[]) {
  return list.reduce<Record<string, number>>((acc, p) => ((acc[p.category] = (acc[p.category] ?? 0) + 1), acc), {});
}
