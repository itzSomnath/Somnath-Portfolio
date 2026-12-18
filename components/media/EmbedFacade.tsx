"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/content/schema";
import { ResponsiveImage, ratio } from "./ResponsiveImage";

/**
 * Long-form video: YouTube (privacy-enhanced) or Vimeo behind a click-to-load facade.
 * No third-party code runs until the visitor clicks play (Part 07 / Part 19).
 */
export function EmbedFacade({
  video,
  title,
  sizes,
}: {
  video: Video;
  title: string;
  sizes: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const embed = video.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1&rel=0&modestbranding=1`
    : video.vimeoId
      ? `https://player.vimeo.com/video/${encodeURIComponent(video.vimeoId)}?autoplay=1&dnt=1`
      : null;
  const host = video.youtubeId ? "YouTube" : video.vimeoId ? "Vimeo" : null;

  return (
    <div
      className="relative overflow-hidden bg-bg-alt"
      style={{ aspectRatio: ratio(video.aspect) }}
    >
      {loaded && embed ? (
        <iframe
          src={embed}
          title={`${title} — video player`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          <ResponsiveImage media={video.poster} sizes={sizes} fill decorative />
          {!embed && video.externalUrl ? (
            // Published, but its host will not play it on other sites: link out instead.
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              aria-label={`${title} — ${video.externalLabel ?? "watch the video"} (opens in a new tab)`}
            >
              <span className="inline-flex size-[4.5rem] items-center justify-center rounded-full border border-accent/70 bg-surface/85 text-ink shadow-lift">
                <Play
                  aria-hidden="true"
                  size={26}
                  strokeWidth={1.5}
                  className="translate-x-0.5"
                />
              </span>
              <span className="t-eyebrow rounded-control bg-surface/90 px-3 py-1.5 text-ink-2">
                {video.externalLabel ?? "Watch the video"} ↗
              </span>
            </a>
          ) : (
            <button
              type="button"
              disabled={!embed}
              onClick={() => setLoaded(true)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              aria-label={
                embed
                  ? `Play ${title} (loads ${host})`
                  : `${title} — video not published yet`
              }
            >
              <span className="inline-flex size-[4.5rem] items-center justify-center rounded-full border border-accent/70 bg-surface/85 text-ink shadow-lift">
                <Play
                  aria-hidden="true"
                  size={26}
                  strokeWidth={1.5}
                  className="translate-x-0.5"
                />
              </span>
              <span className="t-eyebrow rounded-control bg-surface/90 px-3 py-1.5 text-ink-2">
                {embed ? `Click to load from ${host}` : "Video coming soon"}
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
