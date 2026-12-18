"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";
import type { Video } from "@/content/schema";
import { useVideoManager } from "@/hooks/VideoManager";
import { ResponsiveImage, ratio } from "./ResponsiveImage";

type Props = {
  video: Video;
  title: string;
  /** auto: a muted, looping preview plays while it is the page's active video · manual: click to play */
  mode?: "auto" | "manual";
  posterSizes: string;
  eagerPoster?: boolean;
  /** Show the "Watch on …" link under tall (9:16) videos too */
  showLink?: boolean;
  /** Never show the link under the player (the surrounding card already links out) */
  hideLink?: boolean;
  className?: string;
};

const yt = (id: string, preview: boolean) => {
  const q = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0", modestbranding: "1", iv_load_policy: "3" });
  if (preview) {
    q.set("mute", "1");
    q.set("controls", "0");
    q.set("loop", "1");
    q.set("playlist", id); // loop needs the playlist set to the same video
    q.set("disablekb", "1");
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${q}`;
};

/**
 * Hosted video (YouTube / Instagram) that keeps pages fast:
 *  - Only the self-hosted poster image loads with the page; no third-party code until needed.
 *  - YouTube, mode "auto": when the shared VideoManager picks this video (≥ 60 % visible, closest
 *    to centre, one at a time) a muted, looping, chrome-less preview iframe is mounted; it is
 *    removed again as soon as another video takes over or it scrolls away. Reduced motion,
 *    Save-Data and 2G/3G visitors get the poster only (the manager never activates them).
 *  - Clicking swaps in the full player with sound and controls, pinned until scrolled away.
 *  - Instagram: Instagram embeds cannot autoplay and are heavy, so the poster links to the post.
 */
export function EmbedPlayer({ video, title, mode = "auto", posterSizes, eagerPoster = false, showLink = false, hideLink = false, className = "" }: Props) {
  const manager = useVideoManager();
  const id = useId();
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [full, setFull] = useState(false);
  const [shown, setShown] = useState(false);
  const ytId = video.youtubeId;
  const igUrl = video.instagramId ? `https://www.instagram.com/p/${encodeURIComponent(video.instagramId)}/` : null;
  const tall = video.aspect === "9:16";

  useEffect(() => {
    if (!frame.current || !ytId) return;
    return manager.register({
      id,
      el: frame.current,
      mode: mode === "auto" ? "auto" : "manual",
      setNear: () => {},
      setActive,
      mute: () => setFull(false),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, ytId, mode, manager.register]);

  // Losing the active slot (another video started, or scrolled away) unloads the player.
  useEffect(() => {
    if (!active) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFull(false);
      setShown(false);
    }
  }, [active]);

  const playWithSound = () => {
    setShown(false);
    setFull(true);
    manager.requestPlay(id);
    manager.unmuted(id);
  };

  const mounted = !!ytId && (active || full);
  const label = video.externalLabel ?? (igUrl ? "Watch on Instagram" : "Watch on YouTube");
  const external = video.externalUrl ?? igUrl ?? (ytId ? `https://www.youtube.com/watch?v=${ytId}` : null);

  return (
    <div className={className}>
      <div
        ref={frame}
        className={`group relative overflow-hidden bg-[#141311] ${tall ? "rounded-card" : ""}`}
        style={{ aspectRatio: ratio(video.aspect) }}
      >
        <ResponsiveImage media={video.poster} sizes={posterSizes} fill decorative preload={eagerPoster} />

        {mounted && (
          <iframe
            key={full ? "full" : "preview"}
            src={yt(ytId!, !full)}
            title={`${title} — video player`}
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${shown || full ? "opacity-100" : "opacity-0"} ${full ? "" : "pointer-events-none"}`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            // YouTube paints a black frame and spinner first; reveal once it has had a moment to start.
            onLoad={() => setTimeout(() => setShown(true), 700)}
          />
        )}

        {ytId && !full && (
          <button
            type="button"
            onClick={playWithSound}
            className="absolute inset-0 flex items-end justify-start p-3"
            aria-label={`Play ${title} with sound (loads YouTube)`}
          >
            {mounted ? (
              <span className="t-eyebrow inline-flex items-center gap-2 rounded-control bg-black/55 px-3 py-1.5 text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Volume2 aria-hidden="true" size={14} /> Tap for sound
              </span>
            ) : (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                  <Play aria-hidden="true" size={22} strokeWidth={1.5} className="translate-x-0.5" />
                </span>
              </span>
            )}
          </button>
        )}

        {!ytId && igUrl && (
          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
            aria-label={`${title} — watch on Instagram (opens in a new tab)`}
          >
            <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
              <Play aria-hidden="true" size={22} strokeWidth={1.5} className="translate-x-0.5" />
            </span>
            <span className="t-eyebrow rounded-control bg-black/55 px-3 py-1.5 text-white backdrop-blur-sm">Instagram ↗</span>
          </a>
        )}
      </div>
      {external && !hideLink && (!tall || showLink) && (
        <p className="mt-3 text-right">
          <a href={external} target="_blank" rel="noopener noreferrer" className="t-caption underline underline-offset-4 hover:text-ink">
            {label} ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </div>
  );
}

