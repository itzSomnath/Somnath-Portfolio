import type { Media } from "@/content/schema";
import { Picture } from "./Picture";
import blurMap from "@/content/generated/blur.json";

const BLUR = blurMap as Record<string, string>;
/** Ivory-family fallback when no blur preview exists — never a grey box. */
const IVORY = "data:image/svg+xml;base64," + btoaSafe('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="#EEE8DC"/></svg>');

function btoaSafe(s: string) {
  return typeof Buffer !== "undefined" ? Buffer.from(s).toString("base64") : btoa(s);
}

type Props = {
  media: Media;
  /** Describe the real layout, e.g. "(min-width:1024px) 42vw, 100vw" */
  sizes: string;
  /** Only the LCP image (the hero) */
  preload?: boolean;
  className?: string;
  /** Fill a fixed-ratio frame (object-fit: cover around the focal point) */
  fill?: boolean;
  /** Decorative usage: alt="" */
  decorative?: boolean;
  quality?: 55 | 75 | 82;
};

/**
 * ResponsiveImage — ready-made AVIF/WebP files with srcset/sizes, lazy loading,
 * fixed dimensions (no layout shift) and a blur-up placeholder (Part 04).
 */
export function ResponsiveImage({ media, sizes, preload = false, className = "", fill = false, decorative = false, quality = 75 }: Props) {
  const blur = BLUR[media.src] ?? IVORY;
  const common = {
    src: media.src,
    alt: decorative ? "" : media.alt,
    sizes,
    quality,
    placeholder: "blur" as const,
    blurDataURL: blur,
    ...(preload ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : { loading: "lazy" as const }),
    decoding: "async" as const,
  };
  if (fill) {
    return (
      <Picture
        {...common}
        alt={common.alt}
        fill
        className={`object-cover ${className}`}
        style={{ objectPosition: media.focal ?? "50% 50%" }}
      />
    );
  }
  return <Picture {...common} alt={common.alt} width={media.w} height={media.h} className={`h-auto w-full ${className}`} />;
}

/** CSS aspect-ratio string from a ratio label like "16:9". */
export function ratio(label: string) {
  const [w, h] = label.split(":").map(Number);
  return `${w} / ${h}`;
}
