import { cv } from "@/content/cv";
import { formatDate } from "@/lib/projects";
import { CvChooser } from "./CvChooser";
import type { ButtonVariant } from "@/components/ui/Button";

/** Server wrapper: feeds the chooser from content/cv.ts so labels and dates live in one place. */
export function DownloadCv({ variant = "secondary", className, align }: { variant?: ButtonVariant; className?: string; align?: "left" | "right" }) {
  return (
    <CvChooser
      variant={variant}
      className={className}
      align={align}
      lastUpdated={formatDate(cv.lastUpdated)}
      options={[
        { label: cv.variants.technical.label, href: cv.variants.technical.file, description: "Leads with engineering studies and coding projects" },
        { label: cv.variants.creative.label, href: cv.variants.creative.file, description: "Leads with photography and video editing" },
      ]}
    />
  );
}
