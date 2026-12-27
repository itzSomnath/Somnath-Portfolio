import Link from "@/components/ui/Link";
import { cv } from "@/content/cv";
import { formatDate } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { buttonClass } from "@/components/ui/Button";
import { CvDocument } from "@/components/cv/CvDocument";
import { Download } from "lucide-react";
import "@/styles/print.css";

export const metadata = pageMetadata({
  title: "Resume & CV — Somnath",
  absoluteTitle: true,
  description: `Download the technical or creative CV (PDF). Updated ${formatDate(cv.lastUpdated)}.`,
  path: "/resume",
});

/** Resume (Part 13): on-page CV preview + the two PDF downloads with the exact last-updated date. */
export default function ResumePage() {
  const variants = [cv.variants.technical, cv.variants.creative];
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Resume", path: "/resume" }])} />
      <header className="container-site pb-10 pt-12 sm:pt-16">
        <Eyebrow>Resume · PDF</Eyebrow>
        <h1 className="t-h1 mt-4">Resume &amp; CV</h1>
        <span className="gold-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6 text-ink-2">
          Two versions from one source — identical in fact, each leading with its own discipline. Last updated:{" "}
          <time dateTime={cv.lastUpdated} className="font-semibold text-ink">{formatDate(cv.lastUpdated)}</time>.
        </p>
      </header>

      <section id="download" aria-label="Download" className="container-site grid gap-4 pb-14 sm:grid-cols-2">
        {variants.map((v) => (
          <div key={v.file} className="flex flex-col justify-between gap-6 rounded-card border border-line bg-surface p-6">
            <div>
              <h2 className="t-h3">{v.label}</h2>
              <p className="t-eyebrow mt-2 text-accent-text">{v.roleLine}</p>
              <p className="mt-3 text-[0.9375rem] text-ink-2">A4 PDF · selectable text · under 1 MB</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={v.file} download className={buttonClass("primary")}>
                Download PDF<span className="sr-only"> — {v.label}</span> <Download aria-hidden="true" size={16} strokeWidth={1.5} />
              </a>
              <Link href={`/cv/print/${v === cv.variants.creative ? "creative" : "technical"}`} className={buttonClass("secondary")}>
                Print view<span className="sr-only"> — {v.label}</span>
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="preview-title" className="section bg-bg-alt">
        <Container>
          <h2 id="preview-title" className="t-h2">On-page preview</h2>
          <p className="mt-3 text-ink-2">Technical version shown. The PDF is generated from exactly this layout.</p>
          <div className="rail mt-10 overflow-x-auto pb-4" tabIndex={0} role="region" aria-label="CV preview (scrolls sideways on small screens)">
            <div className="mx-auto w-fit origin-top-left shadow-lift">
              <CvDocument variant="technical" embedded />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
