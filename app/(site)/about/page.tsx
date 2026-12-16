import Link from "next/link";
import { profile, timeline } from "@/content/profile";
import { siteMedia } from "@/content/site-media";
import { disciplines } from "@/content/disciplines";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { personSchema, breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { Container, Eyebrow, Section } from "@/components/ui/Primitives";
import { EditText } from "@/components/ui/EditText";
import { Timeline } from "@/components/sections/Timeline";
import { Skills } from "@/components/sections/Skills";

export const metadata = pageMetadata({
  title: "About Somnath — Creative & Technical Portfolio",
  absoluteTitle: true,
  description:
    "Who I am, my journey, skills and experience — a B.Tech engineering student who builds software, and a photographer and video editor with ISKCON Durgapur.",
  path: "/about",
  type: "profile",
});

function SectionHead({ n, title, id }: { n: string; title: string; id: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-5">
      <span aria-hidden="true" className="decor-num font-display text-4xl italic text-accent">{n}</span>
      <h2 id={id} className="t-h2">{title}</h2>
    </div>
  );
}

/**
 * About (Part 11): portrait + personal introduction first, then the journey, education,
 * experience summary, skills, achievements, interests and future goals.
 */
export default function AboutPage() {
  const education = timeline.filter((t) => t.kind === "education");
  const achievements = timeline.filter((t) => t.kind === "achievement");
  const experience = timeline.filter((t) => t.kind === "role");
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />

      {/* Personal introduction */}
      <section aria-labelledby="about-title" className="pb-[var(--section)] pt-10 sm:pt-14">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="relative mx-3 lg:col-span-5 lg:mx-0">
            <span aria-hidden="true" className="absolute -left-3 -top-3 bottom-3 right-3 border border-accent" />
            <div className="relative aspect-[3/4] overflow-hidden bg-bg-alt">
              <ResponsiveImage media={siteMedia.about} sizes="(min-width:1024px) 520px, 100vw" fill preload />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <Eyebrow>About</Eyebrow>
            <h1 id="about-title" className="t-h1 mt-4">{profile.aboutHeading}</h1>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <div className="t-lede mt-8 grid gap-5">
              {profile.story.map((para, i) => (
                <p key={i}><EditText text={para} /></p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Disciplines">
              {disciplines.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/work/${d.id}`}
                    className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-3 text-[0.8125rem] font-semibold text-ink-2 hover:border-taupe hover:text-ink"
                  >
                    {d.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/experience" className="w-full sm:w-auto">View experience</ButtonLink>
              <DownloadCv />
            </div>
          </div>
        </Container>
      </section>

      {/* My journey — creative + technical */}
      <Section tone="white" labelledBy="journey">
        <Container>
          <SectionHead n="01" title="My journey" id="journey" />
          <p className="t-lede mb-12 max-w-3xl text-ink-2">{site.positioning}</p>
          {(profile.journeys.creative || profile.journeys.technical) && (
            <div className="mb-16 grid gap-10 md:grid-cols-2">
              {profile.journeys.creative && (
                <div>
                  <h3 className="t-eyebrow text-accent-text">Creative journey</h3>
                  <p className="mt-3"><EditText text={profile.journeys.creative} /></p>
                </div>
              )}
              {profile.journeys.technical && (
                <div>
                  <h3 className="t-eyebrow text-accent-text">Technical journey</h3>
                  <p className="mt-3"><EditText text={profile.journeys.technical} /></p>
                </div>
              )}
            </div>
          )}
          <div>
            <Timeline entries={timeline} />
          </div>
        </Container>
      </Section>

      {/* Experience summary + education */}
      <Section labelledBy="experience-summary">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHead n="02" title="Professional experience" id="experience-summary" />
            <Timeline entries={experience} />
            <ButtonLink href="/experience" variant="text" className="mt-8" icon={<span aria-hidden="true">→</span>}>
              Full timeline
            </ButtonLink>
          </div>
          <div>
            <SectionHead n="03" title="Education" id="education" />
            <Timeline entries={education} />
          </div>
        </Container>
      </Section>

      {/* Skills */}
      <Section tone="white" labelledBy="skills">
        <Container>
          <SectionHead n="04" title="Skills & tools" id="skills" />
          <Skills />
        </Container>
      </Section>

      {/* Achievements, interests, goals — each shown only once it has real content */}
      {(achievements.length > 0 || profile.interests.length > 0 || !!profile.goals) && (
        <Section labelledBy={achievements.length ? "achievements" : profile.interests.length ? "interests" : "goals"}>
          <Container className="grid gap-16 lg:grid-cols-3">
            {achievements.length > 0 && (
              <div>
                <SectionHead n="05" title="Achievements" id="achievements" />
                <Timeline entries={achievements} />
              </div>
            )}
            {profile.interests.length > 0 && (
              <div>
                <SectionHead n="06" title="Interests" id="interests" />
                <ul className="grid gap-2">
                  {profile.interests.map((it, i) => (
                    <li key={i} className="border-b border-line pb-2"><EditText text={it} /></li>
                  ))}
                </ul>
              </div>
            )}
            {!!profile.goals && (
              <div>
                <SectionHead n="07" title="Future goals" id="goals" />
                <p><EditText text={profile.goals} /></p>
                <ButtonLink href="/contact" className="mt-8">Get in touch</ButtonLink>
              </div>
            )}
          </Container>
        </Section>
      )}
    </>
  );
}
