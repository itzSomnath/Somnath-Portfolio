import Link from "next/link";
import { getProjects, projectHref } from "@/lib/projects";
import { getDiscipline } from "@/content/disciplines";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedPlayer } from "@/components/media/EmbedPlayer";
import { FullVideoLink } from "@/components/media/FullVideoLink";
import { isEmbedded } from "@/lib/video";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { EditText } from "@/components/ui/EditText";

/**
 * Selected work: coding projects lead (engineering student first) — five hand-picked
 * projects with large covers (SHOWCASE) — then the pre-wedding film, two tall reels,
 * a row of spiritual film trailers (all muted, only the one nearest the centre plays)
 * and two photographs at different crops.
 */
/** Coding projects shown on the home page, in order: one large, one tall, then three. */
const SHOWCASE = ["velora-visuals", "flower-generative-art", "falling-sand", "calculator", "cardioid-visualization"];

export function SelectedWork() {
  const all = getProjects();
  const cinematic = all.find((p) => p.discipline === "visual-editing" && p.video?.aspect === "16:9" && (p.video.src || p.video.youtubeId) && p.featured);
  // Featured reels first; only playable ones (self-hosted or YouTube) so they can preview in place.
  const reels = all
    .filter((p) => p.discipline === "visual-editing" && p.video?.aspect === "9:16" && (p.video.src || p.video.youtubeId))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 2);
  const spiritual = all
    .filter((p) => p.discipline === "visual-editing" && p.category === "spiritual" && p.featured && p !== cinematic && p.video?.aspect === "16:9" && (p.video.src || p.video.youtubeId))
    .slice(0, 4);
  const photos = all.filter((p) => p.discipline === "photography" && p.featured).slice(0, 2);
  const coding = all.filter((p) => p.discipline === "coding" && !p.sample);
  // Hand-picked showcase (most visual first); falls back to featured projects if a slug is missing.
  const picked = SHOWCASE.map((s) => coding.find((p) => p.slug === s)).filter((p): p is (typeof coding)[number] => !!p);
  const pool = [...picked, ...coding.filter((p) => p.featured && !picked.includes(p))];
  const [lead, code, ...rest] = pool;
  const more = rest.slice(0, 3);

  const meta = (discipline: Parameters<typeof getDiscipline>[0], year?: string) => {
    const d = getDiscipline(discipline)!;
    return `${d.number} · ${d.title}${year ? ` · ${year}` : ""}`;
  };

  return (
    <section aria-labelledby="selected-title" className="section bg-bg">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent" /> Selected work
            </Eyebrow>
            <h2 id="selected-title" className="t-h1 mt-5">Selected work</h2>
          </div>
          <ButtonLink href="/work" variant="text" icon={<span aria-hidden="true">→</span>}>
            All work
          </ButtonLink>
        </div>

        <VideoManagerProvider>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {lead && (
              <Link href={projectHref(lead)} className="group flex flex-col rounded-card border border-line bg-surface p-4 transition-colors hover:border-taupe sm:p-5 lg:col-span-7" data-reveal>
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={lead.cover} sizes="(min-width:1024px) 720px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <div className="px-1 pb-1 pt-5">
                  <p className="t-eyebrow text-accent-text">{meta("coding")}</p>
                  <h3 className="t-h3 mt-2"><span className="link-draw">{lead.title}</span></h3>
                  <p className="mt-3 line-clamp-2 text-ink-2"><EditText text={lead.summary} /></p>
                  {lead.stack?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${lead.title} stack`}>
                      {lead.stack.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 text-[0.8125rem] text-ink-2">{t}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Link>
            )}
            {code && (
              <Link href={projectHref(code)} className="group flex flex-col rounded-card border border-line bg-surface p-4 transition-colors hover:border-taupe sm:p-5 lg:col-span-5" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt lg:aspect-auto lg:flex-1">
                  <ResponsiveImage media={code.cover} sizes="(min-width:1024px) 520px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <div className="px-1 pb-1 pt-5">
                  <p className="t-eyebrow text-accent-text">{meta("coding")}</p>
                  <h3 className="t-h3 mt-2"><span className="link-draw">{code.title}</span></h3>
                  <p className="mt-3 line-clamp-2 text-ink-2"><EditText text={code.summary} /></p>
                </div>
              </Link>
            )}
            {more.map((p, i) => (
              <Link key={p.slug} href={projectHref(p)} className="group lg:col-span-4" data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-bg-alt">
                  <ResponsiveImage media={p.cover} sizes="(min-width:1024px) 400px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <p className="mt-4 flex items-center justify-between gap-4 font-semibold">
                  <span>
                    <span className="t-eyebrow mr-2 text-accent-text">{getDiscipline("coding")!.number} · Coding</span>
                    <span className="link-draw">{p.title}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </p>
              </Link>
            ))}
            {cinematic?.video && (
              <article className="lg:col-span-8" data-reveal>
                {isEmbedded(cinematic.video) ? (
                  <EmbedPlayer video={cinematic.video} title={cinematic.title} mode="auto" posterSizes="(min-width:1024px) 840px, 100vw" />
                ) : (
                  <VideoPlayer video={cinematic.video} title={cinematic.title} mode="auto" posterSizes="(min-width:1024px) 840px, 100vw" />
                )}
                <Link href={projectHref(cinematic)} className="group mt-4 block">
                  <p className="t-eyebrow text-accent-text">{meta("visual-editing")} {cinematic.sample && <span className="text-ink-2">· Sample Project</span>}</p>
                  <h3 className="t-h3 mt-2"><span className="link-draw">{cinematic.title}</span></h3>
                </Link>
              </article>
            )}
            <div className="grid grid-cols-2 gap-6 lg:col-span-4">
              {reels.map((r, i) => (
                <article key={r.slug} data-reveal style={{ "--reveal-delay": `${(i + 1) * 80}ms` } as React.CSSProperties}>
                  {isEmbedded(r.video) ? (
                    <EmbedPlayer video={r.video!} title={r.title} mode="auto" posterSizes="(min-width:1024px) 200px, 50vw" />
                  ) : (
                    <VideoPlayer video={r.video!} title={r.title} mode="auto" variant="reel" posterSizes="(min-width:1024px) 200px, 50vw" />
                  )}
                  <Link href={projectHref(r)} className="group mt-3 block">
                    <p className="t-eyebrow text-ink-2">{r.category === "spiritual" ? "Spiritual" : "Reel"}</p>
                    <h3 className="mt-1 text-[0.9375rem] font-semibold"><span className="link-draw">{r.title}</span></h3>
                  </Link>
                  <FullVideoLink video={r.video} title={r.title} className="mt-1" />
                </article>
              ))}
            </div>

            {spiritual.length > 0 && (
              <div className="lg:col-span-12" data-reveal>
                <p className="t-eyebrow text-accent-text">{meta("visual-editing")} · Spiritual films</p>
                <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {spiritual.map((p) => (
                    <li key={p.slug}>
                      {isEmbedded(p.video) ? (
                        <EmbedPlayer video={p.video!} title={p.title} mode="auto" posterSizes="(min-width:1024px) 320px, (min-width:640px) 50vw, 100vw" />
                      ) : (
                        <VideoPlayer video={p.video!} title={p.title} mode="auto" posterSizes="(min-width:1024px) 320px, (min-width:640px) 50vw, 100vw" />
                      )}
                      <Link href={projectHref(p)} className="group mt-3 block">
                        <h3 className="text-[0.9375rem] font-semibold"><span className="link-draw">{p.title}</span></h3>
                      </Link>
                      <FullVideoLink video={p.video} title={p.title} className="mt-1" />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {photos[0] && (
              <Link href={projectHref(photos[0])} className="group lg:col-span-7" data-reveal>
                <div className="relative aspect-[3/2] overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={photos[0].cover.w / photos[0].cover.h > 2 ? photos[0].images?.[0] ?? photos[0].cover : photos[0].cover} sizes="(min-width:1024px) 730px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <p className="t-eyebrow mt-4 text-accent-text">{meta("photography")}</p>
                <h3 className="t-h3 mt-2"><span className="link-draw">{photos[0].title}</span></h3>
              </Link>
            )}
            {photos[1] && (
              <Link href={projectHref(photos[1])} className="group lg:col-span-5" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt">
                  <ResponsiveImage media={photos[1].cover.h > photos[1].cover.w ? photos[1].cover : photos[1].images?.[0] ?? photos[1].cover} sizes="(min-width:1024px) 520px, 100vw" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
                </div>
                <p className="t-eyebrow mt-4 text-accent-text">{meta("photography")}</p>
                <h3 className="t-h3 mt-2"><span className="link-draw">{photos[1].title}</span></h3>
              </Link>
            )}

          </div>
        </VideoManagerProvider>
      </Container>
    </section>
  );
}
