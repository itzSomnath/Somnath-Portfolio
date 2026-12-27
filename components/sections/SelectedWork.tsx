import Link from "@/components/ui/Link";
import type { CSSProperties, ReactNode } from "react";
import type { DisciplineId, Media, Project } from "@/content/schema";
import { getProjects, getProjectsByDiscipline, projectHref, projectYear } from "@/lib/projects";
import { getDiscipline, categoryLabel } from "@/content/disciplines";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedPlayer } from "@/components/media/EmbedPlayer";
import { FullVideoLink } from "@/components/media/FullVideoLink";
import { isEmbedded } from "@/lib/video";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { EditText } from "@/components/ui/EditText";
import { Collaborators } from "@/components/sections/Collaborators";

/**
 * Selected work, told as one chapter per discipline. Every chapter opens the same way
 * (gold numeral, title, tagline, "View all"), and every project uses the same card:
 * framed media, a category · year eyebrow, a serif title and one or two lines of summary.
 *  01 Coding — a large lead, a tall second project, then three more.
 *  02 Visual Edit — the pre-wedding film beside two reels, then a row of spiritual films
 *     (muted previews; only the one nearest the centre plays).
 *  03 Photo Edit and 04 Photography — side by side, two frames each.
 */
/** Coding projects shown on the home page, in order: one large, one tall, then three. */
const SHOWCASE = ["manim-math-animations", "flower-generative-art", "velora-visuals", "falling-sand", "calculator"];

const delay = (i: number) => ({ "--reveal-delay": `${i * 80}ms` }) as CSSProperties;
const eyebrow = (p: Project) => [categoryLabel(p.discipline, p.category), projectYear(p)].filter(Boolean).join(" · ");
const playable = (p: Project) => !!(p.video?.src || p.video?.youtubeId);

export function SelectedWork() {
  const all = getProjects();
  const ve = all.filter((p) => p.discipline === "visual-editing" && playable(p));
  const film = ve.find((p) => p.video?.aspect === "16:9" && p.featured);
  const reels = ve
    .filter((p) => p.video?.aspect === "9:16")
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 2);
  const spiritual = ve.filter((p) => p.category === "spiritual" && p.featured && p !== film && p.video?.aspect === "16:9").slice(0, 4);

  const coding = all.filter((p) => p.discipline === "coding" && !p.sample);
  // Hand-picked showcase (most visual first); falls back to featured projects if a slug is missing.
  const picked = SHOWCASE.map((s) => coding.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const [lead, second, ...rest] = [...picked, ...coding.filter((p) => p.featured && !picked.includes(p))];
  const more = rest.slice(0, 3);

  const photoEdit = all.filter((p) => p.discipline === "photo-editing").slice(0, 2);
  const photography = all
    .filter((p) => p.discipline === "photography")
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 2);

  return (
    <section aria-labelledby="selected-title" className="section bg-bg">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[40rem]">
            <Eyebrow className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" /> Selected work
            </Eyebrow>
            <h2 id="selected-title" className="t-h1 mt-5">
              Selected <em className="font-medium">work</em>
            </h2>
            <p className="t-lede mt-5 text-ink-2">A few projects from each discipline — code first, then films, edits and photographs.</p>
          </div>
          <ButtonLink href="/work" variant="text" icon={<span aria-hidden="true">→</span>}>
            All work
          </ButtonLink>
        </div>

        {/* 01 · CODING */}
        <Chapter id="coding">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {lead && (
              <Card project={lead} media={lead.cover} ratio="16 / 10" sizes="(min-width:1024px) 720px, 100vw" className="sm:col-span-2 lg:col-span-7" titleSize="lg" tags={lead.stack} />
            )}
            {second && (
              <Card project={second} media={second.cover} ratio="16 / 10" fillOnDesktop sizes="(min-width:1024px) 520px, 100vw" className="sm:col-span-2 lg:col-span-5" i={1} />
            )}
            {more.map((p, i) => (
              <Card key={p.slug} project={p} media={p.cover} ratio="16 / 10" sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="sm:max-lg:last:col-span-2 lg:col-span-4" i={i} compact />
            ))}
          </div>
        </Chapter>

        {/* 02 · VISUAL EDIT */}
        <VideoManagerProvider>
          <Chapter id="visual-editing">
            <div className="grid gap-6 lg:grid-cols-12">
              {film?.video && (
                <article className="flex flex-col rounded-card border border-line bg-surface p-2.5 sm:p-3 lg:col-span-8" data-reveal>
                  <div className="overflow-hidden rounded-[0.625rem]">
                    {isEmbedded(film.video) ? (
                      <EmbedPlayer video={film.video} title={film.title} mode="auto" posterSizes="(min-width:1024px) 820px, 100vw" hideLink />
                    ) : (
                      <VideoPlayer video={film.video} title={film.title} mode="auto" posterSizes="(min-width:1024px) 820px, 100vw" />
                    )}
                  </div>
                  <Caption project={film} size="lg" />
                </article>
              )}
              <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-4">
                {reels.map((r, i) => (
                  <article key={r.slug} className="flex flex-col rounded-card border border-line bg-surface p-2 sm:p-2.5" data-reveal style={delay(i + 1)}>
                    <div className="overflow-hidden rounded-[0.5rem]">
                      {isEmbedded(r.video) ? (
                        <EmbedPlayer video={r.video!} title={r.title} mode="auto" posterSizes="(min-width:1024px) 200px, 50vw" />
                      ) : (
                        <VideoPlayer video={r.video!} title={r.title} mode="auto" variant="reel" posterSizes="(min-width:1024px) 200px, 50vw" />
                      )}
                    </div>
                    <Caption project={r} size="sm" />
                  </article>
                ))}
              </div>
            </div>

            {spiritual.length > 0 && (
              <div className="mt-12">
                <div className="flex items-center gap-4" data-reveal>
                  <p className="t-eyebrow shrink-0 text-accent-text">Spiritual films</p>
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </div>
                <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {spiritual.map((p, i) => (
                    <li key={p.slug} className="flex flex-col rounded-card border border-line bg-surface p-2 sm:p-2.5" data-reveal style={delay(i)}>
                      <div className="overflow-hidden rounded-[0.5rem]">
                        {isEmbedded(p.video) ? (
                          <EmbedPlayer video={p.video!} title={p.title} mode="auto" posterSizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" hideLink />
                        ) : (
                          <VideoPlayer video={p.video!} title={p.title} mode="auto" posterSizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" />
                        )}
                      </div>
                      <Caption project={p} size="sm" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Chapter>
        </VideoManagerProvider>

        {/* 03 · PHOTO EDIT + 04 · PHOTOGRAPHY, side by side on desktop */}
        <div className="mt-20 grid gap-20 lg:mt-28 lg:grid-cols-2 lg:gap-10">
          {(
            [
              { id: "photo-editing", list: photoEdit },
              { id: "photography", list: photography },
            ] as const
          ).map(({ id, list }) =>
            list.length ? (
              <Chapter key={id} id={id} inline>
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {list.map((p, i) => (
                    <Card key={p.slug} project={p} media={p.cover} ratio="4 / 5" sizes="(min-width:1024px) 300px, 50vw" i={i} compact hideSummary />
                  ))}
                </div>
              </Chapter>
            ) : null,
          )}
        </div>

        <Collaborators className="mt-20 lg:mt-28" />
      </Container>
    </section>
  );
}

/** Chapter header: gold numeral, discipline title and tagline, "View all" on the right. */
function Chapter({ id, children, inline = false }: { id: DisciplineId; children: ReactNode; inline?: boolean }) {
  const d = getDiscipline(id)!;
  const count = getProjectsByDiscipline(id).length;
  return (
    <div className={inline ? "flex flex-col" : "mt-20 lg:mt-28"}>
      <div className="flex flex-col items-start gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6" data-reveal>
        <div className="flex min-w-0 items-baseline gap-4">
          <span aria-hidden="true" className="decor-num font-display text-[2.75rem] italic leading-none text-accent">
            {d.number}
          </span>
          <div>
            <h3 className="t-h3">{d.title}</h3>
            <p className="mt-1 text-[0.9375rem] text-ink-2">{d.tagline}</p>
          </div>
        </div>
        <Link href={`/work/${d.id}`} className="group -mb-2 ml-[calc(2.75rem*0.55+1rem)] inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] sm:mb-0 sm:ml-0">
          <span className="link-draw">View all {count}</span>
          <span aria-hidden="true" className="transition-transform duration-[250ms] group-hover:translate-x-1">→</span>
          <span className="sr-only"> {d.title} projects</span>
        </Link>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

/** One project card: the whole card is one link. */
function Card({
  project: p,
  media,
  ratio,
  sizes,
  className = "",
  i = 0,
  compact = false,
  hideSummary = false,
  fillOnDesktop = false,
  titleSize = "md",
  tags,
}: {
  project: Project;
  media: Media;
  ratio: string;
  sizes: string;
  className?: string;
  i?: number;
  compact?: boolean;
  hideSummary?: boolean;
  fillOnDesktop?: boolean;
  titleSize?: "md" | "lg";
  tags?: string[];
}) {
  return (
    <Link
      href={projectHref(p)}
      className={`group flex flex-col rounded-card border border-line bg-surface p-2 transition-[border-color,box-shadow,translate] duration-[250ms] ease-brand hover:-translate-y-0.5 hover:border-taupe hover:shadow-lift sm:p-2.5 ${className}`}
      data-reveal
      style={delay(i)}
    >
      <div className={`relative overflow-hidden rounded-[0.625rem] bg-bg-alt ${fillOnDesktop ? "lg:!aspect-auto lg:min-h-[18rem] lg:flex-1" : ""}`} style={{ aspectRatio: ratio }}>
        <ResponsiveImage media={media} sizes={sizes} fill decorative className="transition-transform duration-[450ms] ease-brand group-hover:scale-[1.03]" />
      </div>
      <div className={`flex flex-col px-2 ${fillOnDesktop ? "" : "flex-1"} ${compact ? "pb-2 pt-4" : "pb-3 pt-5"}`}>
        <p className="t-eyebrow text-accent-text">{eyebrow(p)}</p>
        <h4 className={`mt-2 font-display leading-tight ${titleSize === "lg" ? "text-[clamp(1.625rem,1.2rem+1vw,2.125rem)]" : compact ? "text-[1.125rem] sm:text-[1.3125rem]" : "text-[1.625rem]"}`}>
          <span className="link-draw">{p.title}</span>
        </h4>
        {!hideSummary && (
          <p className={`mt-2 line-clamp-2 text-ink-2 ${compact ? "text-[0.9375rem]" : ""}`}>
            <EditText text={p.summary} />
          </p>
        )}
        {tags?.length ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${p.title} stack`}>
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-[0.8125rem] text-ink-2">
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        <span className="mt-auto flex items-center gap-2 pt-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-2 transition-colors group-hover:text-ink">
          View project <span aria-hidden="true" className="transition-transform duration-[250ms] group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

/** Caption under a video tile: eyebrow, title link, and where to watch the full video. */
function Caption({ project: p, size }: { project: Project; size: "sm" | "lg" }) {
  const v = p.video;
  const youtube = v && isEmbedded(v) && v.externalUrl ? v : null;
  return (
    <div className={`flex flex-1 flex-col px-2 ${size === "lg" ? "pb-3 pt-5" : "pb-1.5 pt-3.5"}`}>
      <p className="t-eyebrow text-accent-text">{eyebrow(p)}</p>
      <Link href={projectHref(p)} className="group mt-2 block">
        <h4 className={size === "lg" ? "font-display text-[clamp(1.625rem,1.2rem+1vw,2.125rem)] leading-tight" : "text-[0.9375rem] font-semibold leading-snug"}>
          <span className="link-draw">{p.title}</span>
        </h4>
      </Link>
      {size === "lg" && (
        <p className="mt-2 line-clamp-2 text-ink-2">
          <EditText text={p.summary} />
        </p>
      )}
      <div className={size === "lg" ? "mt-auto pt-2" : "pt-1"}>
        {youtube ? (
          <a
            href={youtube.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 text-[0.8125rem] font-medium text-accent-text underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
          >
            {youtube.externalLabel ?? "Watch on YouTube"} <span aria-hidden="true">↗</span>
            <span className="sr-only"> — {p.title} (opens in a new tab)</span>
          </a>
        ) : (
          <FullVideoLink video={v} title={p.title} />
        )}
      </div>
    </div>
  );
}
