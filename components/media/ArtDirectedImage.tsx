import { getImageProps } from "next/image";
import type { Media } from "@/content/schema";
import blurMap from "@/content/generated/blur.json";

const BLUR = blurMap as Record<string, string>;

/**
 * Art-directed crops with <picture> (Part 04): separate desktop and mobile files so
 * the face is never cut by automatic cover-fit. Only the hero uses preload.
 */
export function ArtDirectedImage({
  desktop,
  mobile,
  breakpoint = 1024,
  desktopSizes,
  mobileSizes = "100vw",
  preload = false,
  className = "",
}: {
  desktop: Media;
  mobile: Media;
  breakpoint?: number;
  desktopSizes: string;
  mobileSizes?: string;
  preload?: boolean;
  className?: string;
}) {
  const common = { alt: desktop.alt, quality: 82 as const };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: desktop.src, width: desktop.w, height: desktop.h, sizes: desktopSizes });
  const { props: mobileProps } = getImageProps({
    ...common,
    src: mobile.src,
    width: mobile.w,
    height: mobile.h,
    sizes: mobileSizes,
    ...(preload ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : { loading: "lazy" as const }),
  });
  const blur = BLUR[mobile.src];
  return (
    <picture>
      <source media={`(min-width: ${breakpoint}px)`} srcSet={desktopSrcSet} sizes={desktopSizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...mobileProps}
        className={`block h-full w-full object-cover ${className}`}
        style={{
          objectPosition: mobile.focal ?? "50% 50%",
          ...(blur ? { backgroundImage: `url(${blur})`, backgroundSize: "cover" } : {}),
        }}
      />
    </picture>
  );
}
