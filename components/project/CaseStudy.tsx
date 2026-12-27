import Link from "@/components/ui/Link";
import type { Project } from "@/content/schema";
import { getDiscipline, categoryLabel } from "@/content/disciplines";
import { formatDate, getNextProject, projectHref, projectYear } from "@/lib/projects";
import { getGithubFacts } from "@/lib/github";
import { Container, Eyebrow, MetaItem, SampleBadge, StatusBadge, TagList } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { EmbedFacade } from "@/components/media/EmbedFacade";
import { EmbedPlayer } from "@/components/media/EmbedPlayer";
import { FullVideoLink } from "@/components/media/FullVideoLink";
import { isEmbedded } from "@/lib/video";
import { Gallery } from "@/components/media/Gallery";
import { VideoManagerProvider } from "@/hooks/VideoManager";
import { PreviewFrame } from "./PreviewFrame";
import { ProjectLinks } from "./ProjectLinks";
import { FlowDiagram } from "./FlowDiagram";
import { PostList } from "./PostList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/**
 * Reusable case-study template (Parts 07–10). One template, four layouts:
 * 1 Hero · 2 Lead media · 3 Overview + objective · 4 Approach + process · 5 Software/tools ·
 * 6 Final output · 7 Stills/gallery · 8 Credits · 9 Next project.
 * Empty optional fields are hidden, never shown as "N/A".
 */
export function CaseStudy({ project: p }: { project: Project }) {
  const d = getDiscipline(p.discipline)!;
  const next = getNextProject(p);
  const year = projectYear(p);

  return (
    <article>
      {/* 1 · HERO */}
      <header className="pb-10 pt-8 sm:pt-12 lg:pb-14">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Work", href: "/work" },
              { name: d.title, href: `/work/${d.id}` },
              { name: p.title, href: projectHref(p) },
            ]}
          />
          <Eyebrow className="mt-10">
            {d.number} · {d.title} · {categoryLabel(p.discipline, p.category)}
            {year && <> · <EditText text={year} /></>}
          </Eyebrow>
          <h1 className="t-h1 mt-4 max-w-4xl">{p.title}</h1>
          <span className="gold-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6 text-ink-2">
            <EditText text={p.summary} />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {p.sample && <SampleBadge />}
            {p.personal && <span className="t-eyebrow rounded-control border border-line bg-surface px-2 py-1 text-ink-2">Personal project</span>}
            {p.status && <StatusBadge status={p.status} />}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
            <MetaItem label="Role" value={p.role} />
            <MetaItem label="Date" value={p.date ? formatDate(p.date) : undefined} />
            {isPhoto(p) && <MetaItem label="Location" value={p.location} />}
            {isPhoto(p) && <MetaItem label="Camera & lens" value={p.camera} />}
            {isPhoto(p) && <MetaItem label="Images" value={p.images?.length ? String(p.images.length) : undefined} />}
            {p.discipline === "visual-editing" && <MetaItem label="Software" value={p.software?.join(", ")} />}
          </dl>
        </Container>
      </header>

      {/* 2 · LEAD MEDIA */}
      <LeadMedia project={p} />

      <StandardBody project={p} />

      {/* 8 · CREDITS — only real credits */}
      {!!p.credits?.length && (
        <section aria-labelledby="credits" className="section bg-bg pt-0">
          <Container>
            <h2 id="credits" className="t-eyebrow text-ink-2">Credits</h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {p.credits.map((c) => (
                <div key={c.name + c.role}>
                  <dt className="text-[0.8125rem] text-ink-2">{c.role}</dt>
                  <dd className="font-semibold">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                        {c.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      c.name
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {/* 9 · NEXT PROJECT */}
      {next && (
        <nav aria-label="Next project" className="border-t border-line bg-bg-alt">
          <Container>
            <Link href={projectHref(next)} className="group grid items-center gap-6 py-14 sm:grid-cols-[1fr_auto] lg:py-20">
              <div>
                <p className="t-eyebrow text-accent-text">Next project · {d.title}</p>
                <p className="t-h2 mt-3">
                  <span className="link-draw">{next.title}</span> <span aria-hidden="true">→</span>
                </p>
              </div>
              <div className="relative hidden w-48 overflow-hidden bg-bg sm:block" style={{ aspectRatio: "3 / 2" }}>
                <ResponsiveImage media={next.cover} sizes="192px" fill decorative className="transition-transform duration-[450ms] group-hover:scale-[1.03]" />
              </div>
            </Link>
          </Container>
        </nav>
      )}
    </article>
  );
}

function LeadMedia({ project: p }: { project: Project }) {
  if (p.discipline === "coding") {
    return (
      <section aria-label="Live preview" className="pb-6">
        <Container>
          {p.preview ? (
            <PreviewFrame preview={p.preview} demo={p.links?.find((l) => l.kind === "demo" && l.href && !l.href.endsWith(".apk"))} title={p.title} />
          ) : (
            <div className="relative overflow-hidden bg-bg-alt" style={{ aspectRatio: "16 / 10" }}>
              <ResponsiveImage media={p.cover} sizes="(min-width:1280px) 1280px, 100vw" fill preload />
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ProjectLinks links={p.links} />
            <GithubFacts repo={p.repo} />
          </div>
        </Container>
      </section>
    );
  }
  if (p.video) {
    const isTall = p.video.aspect === "9:16";
    return (
      <section aria-label="Video" className="pb-6">
        <Container className={isTall ? "max-w-[30rem]" : ""}>
          {p.video.src ? (
            <VideoManagerProvider>
              <VideoPlayer video={p.video} title={p.title} mode="auto" variant="featured" posterSizes={isTall ? "480px" : "(min-width:1280px) 1280px, 100vw"} eagerPoster />
            </VideoManagerProvider>
          ) : isEmbedded(p.video) ? (
            <VideoManagerProvider>
              <EmbedPlayer video={p.video} title={p.title} mode="auto" posterSizes={isTall ? "480px" : "(min-width:1280px) 1280px, 100vw"} eagerPoster showLink />
            </VideoManagerProvider>
          ) : (
            <EmbedFacade video={p.video} title={p.title} sizes="(min-width:1280px) 1280px, 100vw" />
          )}
          <FullVideoLink video={p.video} title={p.title} className="mt-3" />
          {p.video.src && <p className="t-caption mt-3">Keyboard: Space or K play/pause · M mute · F fullscreen · ←/→ seek on the scrubber.</p>}
        </Container>
      </section>
    );
  }
  const lead = isPhoto(p) ? p.images?.[0] ?? p.cover : p.cover;
  return (
    <section aria-label="Lead image" className="pb-6">
      <Container>
        <figure>
          <div className="overflow-hidden bg-bg-alt">
            <ResponsiveImage media={lead} sizes="(min-width:1280px) 1280px, 100vw" preload quality={82} />
          </div>
          {lead.caption && (
            <figcaption className="t-caption mt-3">
              <EditText text={lead.caption} />
            </figcaption>
          )}
        </figure>
      </Container>
    </section>
  );
}

function TextBlock({ title, text, id }: { title: string; text?: string; id?: string }) {
  if (!text) return null;
  return (
    <div id={id}>
      <h2 className="t-eyebrow text-accent-text">{title}</h2>
      <p className="mt-4 text-[1.0625rem] leading-relaxed">
        <EditText text={text} />
      </p>
    </div>
  );
}

function Steps({ steps }: { steps?: string[] }) {
  if (!steps?.length) return null;
  return (
    <ol className="mt-6 grid gap-4 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-4 rounded-card border border-line bg-surface p-5">
          <span aria-hidden="true" className="font-display text-3xl italic leading-none text-accent-text">{String(i + 1).padStart(2, "0")}</span>
          <span className="pt-1"><EditText text={s} /></span>
        </li>
      ))}
    </ol>
  );
}

function StandardBody({ project: p }: { project: Project }) {
  const cs = p.caseStudy ?? {};
  const approach = cs.creativeApproach ?? cs.designApproach;
  const tools = p.discipline === "coding" ? p.stack : p.software;
  const stills = p.images;
  return (
    <>
      {/* 3 · OVERVIEW + OBJECTIVE */}
      {(cs.overview || cs.objective || cs.problem) && (
        <section aria-label="Overview" className="section bg-bg">
          <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <TextBlock title="Overview" text={cs.overview} />
            <div className="grid gap-10">
              <TextBlock title="Problem" text={cs.problem} />
              <TextBlock title="Objective" text={cs.objective} />
            </div>
          </Container>
        </section>
      )}

      {/* 4 · APPROACH + PROCESS */}
      {(approach || cs.process?.length) && (
        <section aria-labelledby="approach" className="section bg-surface">
          <Container>
            <h2 id="approach" className="t-h2">{p.discipline === "visual-editing" ? "Approach & editing process" : "Approach & process"}</h2>
            <span className="gold-rule mt-5" aria-hidden="true" />
            {approach && (
              <p className="t-body mt-8 text-[1.0625rem]">
                <EditText text={approach} />
              </p>
            )}
            <Steps steps={cs.process} />
          </Container>
        </section>
      )}

      {/* 4b · HOW IT WORKS (diagram) */}
      {cs.flow && (
        <section aria-labelledby="how" className="section bg-surface">
          <Container>
            <h2 id="how" className="t-h2">How it works</h2>
            <span className="gold-rule mb-10 mt-5" aria-hidden="true" />
            <FlowDiagram flow={cs.flow} />
          </Container>
        </section>
      )}

      {/* 4c · PUBLISHED POSTS */}
      {!!p.posts?.length && (
        <section aria-labelledby="posts" className="section bg-bg">
          <Container>
            <h2 id="posts" className="t-h2">Watch the videos</h2>
            <span className="gold-rule mb-10 mt-5" aria-hidden="true" />
            <PostList posts={p.posts} />
          </Container>
        </section>
      )}

      {/* Coding: screens come before the tools, right after the diagram */}
      {p.discipline === "coding" && !!stills?.length && (
        <section aria-labelledby="gallery" className={`section ${p.posts?.length ? "bg-surface" : "bg-bg"}`}>
          <Container>
            <h2 id="gallery" className="t-h2">A look inside</h2>
            <span className="gold-rule mb-10 mt-5" aria-hidden="true" />
            <Gallery images={stills} title={p.title} layout="grid" />
          </Container>
        </section>
      )}

      {/* 5 · SOFTWARE / TOOLS  ·  6 · FINAL OUTPUT */}
      {(tools?.length || cs.technologies?.length || cs.output?.length || cs.challenges?.length || cs.result) && (
        <section aria-label="Tools and output" className="section bg-bg">
          <Container className="grid gap-12 lg:grid-cols-2">
            {(tools?.length || cs.technologies?.length) && (
              <div>
                <h2 className="t-eyebrow text-accent-text">{p.discipline === "coding" ? "Technologies / stack" : "Software & tools"}</h2>
                <div className="mt-5">
                  <TagList items={[...(tools ?? []), ...(cs.technologies ?? []).filter((t) => !tools?.includes(t))]} label="Tools" />
                </div>
              </div>
            )}
            {!!cs.output?.length && (
              <div>
                <h2 className="t-eyebrow text-accent-text">Final output</h2>
                <dl className="mt-5 grid grid-cols-3 gap-6">
                  {cs.output.map((o) => (
                    <MetaItem key={o.label} label={o.label} value={o.value} />
                  ))}
                </dl>
              </div>
            )}
            {!!cs.challenges?.length && (
              <div className="lg:col-span-2">
                <h2 className="t-eyebrow text-accent-text">Challenges & solutions</h2>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {cs.challenges.map((c, i) => (
                    <li key={i} className="rounded-card border border-line bg-surface p-5">
                      <p className="font-semibold"><EditText text={c.challenge} /></p>
                      <p className="mt-2 text-ink-2"><EditText text={c.solution} /></p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {cs.result && (
              <div className="lg:col-span-2">
                <TextBlock title="Result" text={cs.result} />
              </div>
            )}
          </Container>
        </section>
      )}

      {/* 7 · STILLS / GALLERY */}
      {p.discipline !== "coding" && !!stills?.length && (
        <section aria-labelledby="gallery" className="section bg-surface">
          <Container>
            <h2 id="gallery" className="t-h2">{isPhoto(p) ? "The series" : "Stills"}</h2>
            <span className="gold-rule mb-10 mt-5" aria-hidden="true" />
            <Gallery images={stills} title={p.title} syncHash={isPhoto(p)} />
          </Container>
        </section>
      )}
    </>
  );
}

function GithubFacts({ repo }: { repo?: string }) {
  const facts = getGithubFacts(repo);
  if (!facts) return null;
  return (
    <dl className="flex flex-wrap gap-6 text-[0.8125rem] text-ink-2">
      {facts.language && (
        <div className="flex gap-2"><dt>Language</dt><dd className="font-semibold text-ink">{facts.language}</dd></div>
      )}
      {facts.pushedAt && (
        <div className="flex gap-2"><dt>Last updated</dt><dd className="font-semibold text-ink">{formatDate(facts.pushedAt.slice(0, 10))}</dd></div>
      )}
      {typeof facts.stars === "number" && (
        <div className="flex gap-2"><dt>Stars</dt><dd className="font-semibold text-ink">{facts.stars}</dd></div>
      )}
    </dl>
  );
}

function isPhoto(p: Project) {
  return p.discipline === "photography" || p.discipline === "photo-editing";
}
