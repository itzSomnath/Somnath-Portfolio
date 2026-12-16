import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CV_VARIANTS, cv, type CvVariant } from "@/content/cv";
import { site } from "@/content/site";
import { CvDocument } from "@/components/cv/CvDocument";
import "@/styles/print.css";

/**
 * Print route for the PDF generator (scripts/build-cv.mjs): /cv/print/creative, /cv/print/technical.
 * A normal HTML route styled with @page { size: A4; margin: 16mm }. Not indexed.
 */
export function generateStaticParams() {
  return CV_VARIANTS.map((variant) => ({ variant }));
}

export async function generateMetadata({ params }: PageProps<"/cv/print/[variant]">): Promise<Metadata> {
  const { variant } = await params;
  const v = cv.variants[variant as CvVariant];
  return {
    // The PDF title (document properties) comes from this <title>.
    title: { absolute: v ? `${site.name} — ${v.label}` : "CV" },
    robots: { index: false, follow: false },
  };
}

export default async function CvPrintPage({ params }: PageProps<"/cv/print/[variant]">) {
  const { variant } = await params;
  if (!(CV_VARIANTS as readonly string[]).includes(variant)) notFound();
  return (
    <div className="bg-bg-alt py-8 print:bg-white print:py-0">
      <p className="cv-screen-only container-site mb-6 text-center text-[0.8125rem] text-ink-2">
        Print preview · {cv.variants[variant as CvVariant].label} — this page is printed to PDF by <code>npm run build:cv</code>.
      </p>
      <div className="mx-auto w-fit shadow-lift print:shadow-none">
        <CvDocument variant={variant as CvVariant} />
      </div>
    </div>
  );
}
