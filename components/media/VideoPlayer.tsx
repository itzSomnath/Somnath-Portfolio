"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import type { Video } from "@/content/schema";
import { useVideoManager } from "@/hooks/VideoManager";
import { formatTime, scrubberText } from "@/lib/video";
import { ResponsiveImage, ratio } from "./ResponsiveImage";

type Status = "idle" | "loading" | "playing" | "paused" | "error";

type Props = {
  video: Video;
  title: string;
  /** auto: plays muted when ≥ 60 % visible · hover: on hover/tap only · manual: on click only */
  mode?: "auto" | "hover" | "manual";
  variant?: "featured" | "reel";
  posterSizes: string;
  eagerPoster?: boolean;
  className?: string;
};

const STALL_TIMEOUT = 8000;

/**
 * VideoPlayer (Part 07): poster first, source attached lazily, muted + playsInline,
 * one stream at a time via the VideoManager, custom accessible controls:
 *   Space/K play·pause · M mute · F fullscreen · ←/→ seek 5 s on the scrubber · Esc exits fullscreen.
 * Failure: play() rejection / error / 8 s stall → poster with Retry and a "Watch on…" link.
 */
export function VideoPlayer({ video, title, mode = "auto", variant = "featured", posterSizes, eagerPoster = false, className = "" }: Props) {
  const manager = useVideoManager();
  const id = useId();
  const frame = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const stall = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [muted, setMuted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(video.durationSec ?? 0);
  const [fullscreen, setFullscreen] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [hasPlayed, setHasPlayed] = useState(false);

  const src = video.src;

  // Register with the page's single manager
  useEffect(() => {
    if (!frame.current || !src) return;
    return manager.register({
      id,
      el: frame.current,
      mode,
      setNear,
      setActive,
      mute: () => {
        if (vid.current) vid.current.muted = true;
        setMuted(true);
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, src, mode, manager.register]);

  const clearStall = () => {
    if (stall.current) clearTimeout(stall.current);
    stall.current = null;
  };

  // Attach the source only near the viewport (and never on constrained connections
  // until the visitor asks); release it again when far away to free memory.
  useEffect(() => {
    const v = vid.current;
    if (!v || !src) return;
    const want = (near && !manager.limited) || active;
    if (want && !v.getAttribute("src")) {
      v.preload = "metadata";
      v.src = src;
    } else if (!want && !near && v.getAttribute("src")) {
      v.pause();
      v.removeAttribute("src");
      v.load();
      setStatus((s) => (s === "error" ? s : "idle"));
    }
  }, [near, active, src, manager.limited]);

  // Play / pause when the manager changes the active video
  useEffect(() => {
    const v = vid.current;
    if (!v || !src) return;
    if (active) {
      if (status === "error") return;
      v.muted = muted;
      v.playsInline = true;
      if (!v.getAttribute("src")) v.src = src;
      // Mirrors the media element (external system) as playback is requested.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus((s) => (s === "playing" ? s : "loading"));
      v.play().catch(() => {
        // Autoplay blocked (e.g. iOS Low Power Mode): keep the poster + Play control usable.
        setStatus("idle");
        manager.release(id);
      });
    } else {
      v.pause();
      // starting another video re-mutes this one
      v.muted = true;
      setMuted(true);
      clearStall();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Media events
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const onPlaying = () => {
      clearStall();
      setStatus("playing");
      setHasPlayed(true);
      setAnnounce(v.muted ? "Video playing, sound off" : "Video playing, sound on");
    };
    const onPause = () => {
      clearStall();
      setStatus((s) => (s === "error" ? s : v.getAttribute("src") ? "paused" : "idle"));
      setAnnounce("Video paused");
    };
    const onWaiting = () => {
      clearStall();
      stall.current = setTimeout(() => {
        v.pause();
        setStatus("error");
        manager.release(id);
        setAnnounce("Video could not load");
      }, STALL_TIMEOUT);
    };
    const onTime = () => {
      clearStall();
      setCurrent(v.currentTime);
    };
    const onMeta = () => {
      if (Number.isFinite(v.duration) && v.duration > 0) setDuration(v.duration);
    };
    const onError = () => {
      if (!v.getAttribute("src")) return; // released on purpose
      clearStall();
      setStatus("error");
      manager.release(id);
      setAnnounce("Video could not load");
    };
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    v.addEventListener("waiting", onWaiting);
    v.addEventListener("stalled", onWaiting);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("durationchange", onMeta);
    v.addEventListener("error", onError);
    return () => {
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("waiting", onWaiting);
      v.removeEventListener("stalled", onWaiting);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("durationchange", onMeta);
      v.removeEventListener("error", onError);
      clearStall();
    };
  }, [id, manager]);

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const playing = status === "playing" || status === "loading";

  const togglePlay = useCallback(() => {
    if (!src) return;
    if (playing && active) {
      vid.current?.pause();
      manager.release(id);
    } else {
      manager.requestPlay(id);
    }
  }, [src, playing, active, manager, id]);

  const toggleMute = useCallback(() => {
    const v = vid.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    setAnnounce(next ? "Sound off" : "Sound on");
    if (!next) {
      manager.unmuted(id);
      if (!active) manager.requestPlay(id);
    }
  }, [muted, manager, id, active]);

  const toggleFullscreen = useCallback(async () => {
    const el = frame.current;
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      return;
    }
    if (el.requestFullscreen) {
      await el.requestFullscreen().catch(() => v?.webkitEnterFullscreen?.());
    } else {
      v?.webkitEnterFullscreen?.(); // iOS Safari: native video fullscreen
    }
    if (!active) manager.requestPlay(id);
  }, [active, manager, id]);

  const seek = (to: number) => {
    const v = vid.current;
    if (!v) return;
    const max = duration || v.duration || 0;
    v.currentTime = Math.max(0, Math.min(max, to));
    setCurrent(v.currentTime);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const onButton = target.tagName === "BUTTON" || target.tagName === "A";
    const key = e.key.toLowerCase();
    if ((key === " " || key === "enter") && onButton) return; // the button handles it
    if (key === " " || key === "k") {
      e.preventDefault();
      togglePlay();
    } else if (key === "m") {
      e.preventDefault();
      toggleMute();
    } else if (key === "f") {
      e.preventDefault();
      toggleFullscreen();
    }
  };

  const onScrubKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); e.stopPropagation(); seek(current + 5); }
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); seek(current - 5); }
    if (e.key === "Home") { e.preventDefault(); seek(0); }
    if (e.key === "End") { e.preventDefault(); seek(duration); }
  };

  const onScrubPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    seek(p * (duration || 0));
  };

  const hoverProps =
    mode === "hover"
      ? {
          onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && manager.requestPlay(id),
          onPointerLeave: (e: PointerEvent) => {
            if (e.pointerType === "mouse" && active) {
              vid.current?.pause();
              manager.release(id);
            }
          },
        }
      : {};

  const isReel = variant === "reel";
  const showVideo = hasPlayed && status !== "idle" && status !== "error";
  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div
      ref={frame}
      role="group"
      aria-label={`Video: ${title}`}
      tabIndex={0}
      onKeyDown={onKey}
      {...hoverProps}
      className={`group/player relative isolate overflow-hidden bg-bg-alt outline-offset-4 ${
        isReel && active ? "outline-2 outline-accent outline" : ""
      } ${fullscreen ? "flex items-center justify-center bg-ink" : ""} ${className}`}
      style={fullscreen ? undefined : { aspectRatio: ratio(video.aspect) }}
    >
      {/* Poster — the only video-related image eager-loaded, and only for the first items */}
      <div className={`absolute inset-0 transition-opacity duration-[450ms] ${showVideo ? "opacity-0" : "opacity-100"}`} aria-hidden={showVideo}>
        <ResponsiveImage media={video.poster} sizes={posterSizes} fill preload={eagerPoster} decorative />
      </div>

      {src && (
        <video
          ref={vid}
          className={`absolute inset-0 h-full w-full ${fullscreen ? "object-contain" : "object-cover"} transition-opacity duration-[450ms] ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
          muted
          playsInline
          loop
          preload="none"
          aria-label={title}
          onClick={togglePlay}
          disablePictureInPicture
        >
          {video.captionsSrc && <track kind="captions" src={video.captionsSrc} srcLang="en" label="English" />}
        </video>
      )}

      {/* "Playing · Sound off" badge so muted playback never looks like a bug */}
      {playing && hasPlayed && (
        <span className="t-eyebrow pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-control bg-surface/90 px-2.5 py-1.5 text-ink">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Playing · {muted ? "Sound off" : "Sound on"}
        </span>
      )}
      {isReel && !playing && video.durationSec && status !== "error" && (
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-control bg-surface/90 px-2 py-1 text-[0.75rem] font-semibold tabular-nums text-ink">
          {formatTime(video.durationSec)}
        </span>
      )}

      {/* Big play affordance while idle / paused */}
      {status !== "error" && !playing && (
        <button
          type="button"
          onClick={togglePlay}
          disabled={!src}
          className="absolute inset-0 z-10 flex items-center justify-center"
          aria-label={src ? `Play video: ${title}` : `${title} — video not added yet`}
        >
          <span className={`inline-flex items-center justify-center rounded-full border border-accent/70 bg-surface/85 text-ink shadow-lift transition-transform duration-[250ms] group-hover/player:scale-105 ${isReel ? "size-14" : "size-[4.5rem]"}`}>
            <Play aria-hidden="true" size={isReel ? 20 : 26} strokeWidth={1.5} className="translate-x-0.5" />
          </span>
          {manager.limited && !isReel && (
            <span className="t-eyebrow absolute bottom-4 left-1/2 -translate-x-1/2 rounded-control bg-surface/90 px-3 py-1.5 text-ink-2">
              Tap to play · autoplay off to save data
            </span>
          )}
        </button>
      )}

      {/* Error / blocked state */}
      {status === "error" && (
        <div role="alert" className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-bg/92 p-6 text-center">
          <p className="max-w-xs text-[0.9375rem] text-ink">This video couldn’t load. Check your connection or try again.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                vid.current?.load();
                manager.requestPlay(id);
              }}
              className="t-button inline-flex min-h-11 items-center gap-2 rounded-control bg-ink px-5 text-white hover:bg-accent hover:text-ink"
            >
              <RotateCcw aria-hidden="true" size={16} strokeWidth={1.5} /> Retry
            </button>
            {video.externalUrl && (
              <a href={video.externalUrl} target="_blank" rel="noopener noreferrer" className="t-button inline-flex min-h-11 items-center rounded-control border-[1.2px] border-ink px-5 text-ink hover:bg-bg-alt">
                {video.externalLabel ?? "Watch on YouTube"} <span aria-hidden="true" className="ml-1">↗</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Control bar: always visible on touch; on hover / keyboard focus on desktop */}
      {src && hasPlayed && status !== "error" && (
        <div
          className={`absolute inset-x-0 bottom-0 z-20 flex items-center gap-1 bg-gradient-to-t from-ink/55 to-transparent px-2 pb-2 pt-8 text-white transition-opacity duration-[250ms] [@media(pointer:coarse)]:opacity-100 ${
            playing ? "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100" : "opacity-100"
          }`}
        >
          <CtrlButton label={playing ? "Pause video" : "Play video"} onClick={togglePlay}>
            {playing ? <Pause size={20} strokeWidth={1.5} aria-hidden="true" /> : <Play size={20} strokeWidth={1.5} aria-hidden="true" />}
          </CtrlButton>
          {!isReel && (
            <>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(current)}
                aria-valuetext={scrubberText(current, duration)}
                onKeyDown={onScrubKey}
                onPointerDown={onScrubPointer}
                className="relative mx-2 flex h-11 flex-1 cursor-pointer items-center"
              >
                <span className="h-[3px] w-full rounded-full bg-white/35" />
                <span className="absolute left-0 h-[3px] rounded-full bg-accent" style={{ width: `${progress}%` }} />
                <span className="absolute size-3 -translate-x-1/2 rounded-full bg-white" style={{ left: `${progress}%` }} />
              </div>
              <span className="min-w-[5.5rem] text-center text-[0.75rem] font-semibold tabular-nums">
                {formatTime(current)} / {formatTime(duration)}
              </span>
            </>
          )}
          {isReel && <span className="flex-1" />}
          <CtrlButton label={muted ? "Unmute video" : "Mute video"} pressed={!muted} onClick={toggleMute}>
            {muted ? <VolumeX size={20} strokeWidth={1.5} aria-hidden="true" /> : <Volume2 size={20} strokeWidth={1.5} aria-hidden="true" />}
          </CtrlButton>
          <CtrlButton label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize size={20} strokeWidth={1.5} aria-hidden="true" /> : <Maximize size={20} strokeWidth={1.5} aria-hidden="true" />}
          </CtrlButton>
        </div>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}

function CtrlButton({ label, onClick, children, pressed }: { label: string; onClick: () => void; children: React.ReactNode; pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...(pressed !== undefined ? { "aria-pressed": pressed } : {})}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-control hover:bg-white/15 focus-visible:outline-white"
    >
      {children}
    </button>
  );
}
