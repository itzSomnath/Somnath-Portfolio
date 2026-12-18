import Link from "next/link";
import type { Project } from "@/content/schema";
import { getDiscipline } from "@/content/disciplines";
import { getProjectsByDiscipline, projectHref } from "@/lib/projects";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedPlayer } from "@/components/media/EmbedPlayer";
import { FullVideoLink } from "@/components/media/FullVideoLink";
import { isEmbedded } from "@/lib/video";
import { Filterable, FilterItem } from "@/components/ui/Filters";
import { MetaItem } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/project/ProjectCard";
import { EditText } from "@/components/ui/EditText";
import { DisciplineIntro } from "./PageIntro";

/**
 * Video portfolio (Part 07): a cinematic featured player and a wall of reels.
 * One video plays at a time, always muted until the visitor chooses otherwise.
 * Desktop: featured + 5-col wall · laptop 4 · tablet 3 · mobile: snap-scroll rail.
 */
export function VisualEditingPortfolio() {
  const d = getDiscipline("visual-editing")!;
  const all = getProjectsByDiscipline("visual-editing");
  const featured = all.find((p) => p.featured && (p.video?.src || p.video?.youtubeId) && p.video.aspect === "16:9");
  const reels = all.filter((p) => p.video?.aspect === "9:16");
  // Every other wide video plays in place (trailers self-hosted, long-form via YouTube), spiritual films first.
  const films = all.filter((p) => p !== featured && p.video?.aspect === "16:9" && (p.video.src || p.video.youtubeId));
  const others = all.filter((p) => p !== featured && !reels.includes(p) && !films.includes(p));
  const counts = countBy(all);

  return (
    <>
      <DisciplineIntro d={d} />
      <VideoManagerProvider>
        <Filterable categories={d.categories} counts={counts} label="Filter video work" className="container-site">
          <div className="container-site pb-[var(--section)]">
            {featured?.video && (
              <FilterItem category={featured.category} className="mt-10">
                <section aria-labelledby="featured-video" className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    {isEmbedded(featured.video) ? (
                      <EmbedPlayer video={featured.video} title={featured.title} mode="auto" posterSizes="(min-width:1024px) 840px, 100vw" eagerPoster />
                    ) : (
                      <VideoPlayer video={featured.video} title={featured.title} mode="auto" posterSizes="(min-width:1024px) 840px, 100vw" eagerPoster />
                    )}
                  </div>
                  <div className="lg:col-span-4">
                    <p className="t-eyebrow text-accent-text">
                      Featured · {d.categories.find((c) => c.id === featured.category)?.label}
                      {featured.sample && <span className="text-ink-2"> · Sample Project</span>}
                    </p>
                    <h2 id="featured-video" className="t-h2 mt-3">{featured.title}</h2>
                    <p className="mt-4 text-ink-2"><EditText text={featured.summary} /></p>
                    <dl className="mt-6 grid gap-4 border-t border-line pt-5">
                      <MetaItem label="Software" value={featured.software?.join(", ")} />
                      <MetaItem label="Duration" value={featured.caseStudy?.output?.find((o) => o.label === "Duration")?.value} />
                      <MetaItem label="Role" value={featured.role} />
                    </dl>
                    <ButtonLink href={projectHref(featured)} variant="secondary" className="mt-8">
                      View case study
                    </ButtonLink>
                  </div>
                </section>
              </FilterItem>
            )}

            {films.length > 0 && (
              <FilterItem category={[...new Set(films.map((r) => r.category))]} className="mt-16 lg:mt-24">
                <section aria-labelledby="films-title">
                  <h2 id="films-title" className="t-h2">Films &amp; trailers</h2>
                  <p className="mt-3 max-w-[60ch] text-ink-2">Short muted trailers play here as you scroll; tap a film for the full video and credits.</p>
                  <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
                    {films.map((p) => (
                      <FilterItem as="li" key={p.slug} category={p.category}>
                        <FilmTile project={p} label={d.categories.find((c) => c.id === p.category)?.label} />
                      </FilterItem>
                    ))}
                  </ul>
                </section>
              </FilterItem>
            )}

            <FilterItem category={[...new Set(reels.map((r) => r.category))]} className="mt-16 lg:mt-24">
              <section aria-labelledby="reels-title">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 id="reels-title" className="t-h2">Reels &amp; shorts</h2>
                  <p className="t-caption hidden sm:block">Space/K play · M mute · F fullscreen — when a video has focus</p>
                </div>
                <ul className="rail -mx-[var(--margin)] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--margin)] pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-5">
                  {reels.map((r, i) => (
                    <FilterItem as="li" key={r.slug} category={r.category} className="w-[72vw] max-w-[20rem] shrink-0 snap-center sm:w-auto sm:max-w-none">
                      <ReelTile project={r} eager={i < 2} />
                    </FilterItem>
                  ))}
                </ul>
              </section>
            </FilterItem>

            {others.length > 0 && (
              <FilterItem category={[...new Set(others.map((r) => r.category))]} className="mt-16 lg:mt-24">
                <section aria-labelledby="more-video">
                  <h2 id="more-video" className="t-h2">Long-form &amp; photo editing</h2>
                  <ul className="mt-8 grid gap-6 md:grid-cols-2">
                    {others.map((p, i) => (
                      <FilterItem as="li" key={p.slug} category={p.category}>
                        <ProjectCard project={p} index={i} sizes="(min-width:768px) 50vw, 100vw" ratio={p.video ? "16 / 9" : "3 / 2"} />
                      </FilterItem>
                    ))}
                  </ul>
                </section>
              </FilterItem>
            )}
          </div>
        </Filterable>
      </VideoManagerProvider>
    </>
  );
}

function ReelTile({ project: r, eager }: { project: Project; eager: boolean }) {
  return (
    <article>
      {isEmbedded(r.video) ? (
        <EmbedPlayer video={r.video!} title={r.title} mode="auto" posterSizes="(min-width:1440px) 240px, (min-width:640px) 30vw, 72vw" eagerPoster={eager} />
      ) : (
        <VideoPlayer video={r.video!} title={r.title} mode="auto" variant="reel" posterSizes="(min-width:1440px) 240px, (min-width:640px) 30vw, 72vw" eagerPoster={eager} />
      )}
      <Link href={projectHref(r)} className="group mt-3 block">
        <h3 className="text-[0.9375rem] font-semibold"><span className="link-draw">{r.title}</span></h3>
        {r.sample && <p className="t-caption">Sample Project</p>}
      </Link>
      <FullVideoLink video={r.video} title={r.title} className="mt-1" />
    </article>
  );
}

function FilmTile({ project: p, label }: { project: Project; label?: string }) {
  const sizes = "(min-width:768px) 50vw, 100vw";
  return (
    <article>
      {isEmbedded(p.video) ? (
        <EmbedPlayer video={p.video!} title={p.title} mode="auto" posterSizes={sizes} />
      ) : (
        <VideoPlayer video={p.video!} title={p.title} mode="auto" posterSizes={sizes} />
      )}
      <Link href={projectHref(p)} className="group mt-3 block">
        {label && <p className="t-eyebrow text-accent-text">{label}</p>}
        <h3 className="mt-1 text-[1.0625rem] font-semibold"><span className="link-draw">{p.title}</span></h3>
        <p className="mt-1 text-[0.9375rem] text-ink-2">{p.summary}</p>
      </Link>
      <FullVideoLink video={p.video} title={p.title} className="mt-1" />
    </article>
  );
}

export function countBy(list: Project[]) {
  return list.reduce<Record<string, number>>((acc, p) => ((acc[p.category] = (acc[p.category] ?? 0) + 1), acc), {});
}
