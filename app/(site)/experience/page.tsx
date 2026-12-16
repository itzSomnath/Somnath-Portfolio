import { timeline } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { Timeline } from "@/components/sections/Timeline";
import { DownloadCv } from "@/components/cv/DownloadCv";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Full timeline of Somnath’s roles, dates, responsibilities and organisations — engineering studies, software development, video editing and photography.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Experience", path: "/experience" }])} />
      <header className="container-site pb-12 pt-12 sm:pt-16">
        <Eyebrow>Roles · dates · responsibilities</Eyebrow>
        <h1 className="t-h1 mt-4">Experience</h1>
        <span className="gold-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6 text-ink-2">
          Newest first, with exact dates. Every claim links to work that shows it — or stays out until it can.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <DownloadCv variant="primary" />
          <ButtonLink href="/contact" variant="secondary">Contact</ButtonLink>
        </div>
      </header>
      <section aria-label="Timeline" className="section bg-surface">
        <Container>
          <Timeline entries={timeline} detailed />
        </Container>
      </section>
    </>
  );
}
