"use client";

import { useState } from "react";
import { MonitorPlay } from "lucide-react";
import type { Preview, ProjectLink } from "@/content/schema";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { VideoManagerProvider } from "@/hooks/VideoManager";

/**
 * Live preview panel (Part 10). Loads only after a click, so third-party code never
 * runs on page load. Fallback ladder:
 *   1 Sandboxed iframe (click to load) → 2 Interactive screenshots → 3 Recorded demo → 4 Screenshot + link
 * Sandbox: allow-scripts allow-forms allow-popups — NEVER allow-same-origin together
 * with allow-scripts, never allow-top-navigation. No camera/mic/geolocation/payment.
 */
export function PreviewFrame({ preview, demo, title }: { preview: Preview; demo?: ProjectLink; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const [shot, setShot] = useState(0);
  const demoHref = demo?.href || (preview.kind === "iframe" ? preview.url : "");

  const bar = (
    <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-line bg-bg px-4 py-2">
      <p className="t-eyebrow truncate text-ink-2">
        Preview · {preview.kind === "iframe" ? preview.url.replace(/^https?:\/\//, "") : preview.kind === "recording" ? "recorded demo" : "screenshot"}
      </p>
      {demoHref && (
        <a href={demoHref} target="_blank" rel="noopener noreferrer" className="t-button inline-flex min-h-11 items-center gap-1 text-ink hover:text-accent-text">
          Open in new tab <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      {bar}
      {preview.kind === "iframe" && (
        <div className="relative bg-bg-alt" style={{ aspectRatio: "16 / 10" }}>
          {loaded ? (
            <iframe
              src={preview.url}
              title={preview.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-forms allow-popups"
              allow=""
              className="absolute inset-0 h-full w-full bg-surface"
            />
          ) : (
            <button type="button" onClick={() => setLoaded(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <span className="inline-flex size-16 items-center justify-center rounded-full border border-accent/70 bg-surface text-ink shadow-lift">
                <MonitorPlay aria-hidden="true" size={24} strokeWidth={1.5} />
              </span>
              <span className="t-button text-ink">Load live preview</span>
              <span className="t-caption max-w-sm">Runs in a sandboxed frame. If the site refuses to be framed, use “Open in new tab”.</span>
            </button>
          )}
        </div>
      )}
      {preview.kind === "screenshots" && (
        <div>
          <div className="relative bg-bg-alt" style={{ aspectRatio: `${preview.images[shot].w} / ${preview.images[shot].h}` }}>
            <ResponsiveImage media={preview.images[shot]} sizes="(min-width:1024px) 60vw, 100vw" fill />
          </div>
          <div role="group" aria-label={`${title} screenshots`} className="flex gap-2 border-t border-line p-3">
            {preview.images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === shot}
                onClick={() => setShot(i)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control border px-3 text-[0.8125rem] font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white aria-[pressed=false]:border-line"
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
      {preview.kind === "recording" && (
        <VideoManagerProvider>
          <VideoPlayer video={preview.video} title={`${title} — recorded demo`} mode="auto" posterSizes="(min-width:1024px) 60vw, 100vw" />
        </VideoManagerProvider>
      )}
      {preview.kind === "screenshot" && (
        <div className="relative bg-bg-alt" style={{ aspectRatio: `${preview.image.w} / ${preview.image.h}` }}>
          <ResponsiveImage media={preview.image} sizes="(min-width:1024px) 60vw, 100vw" fill />
        </div>
      )}
    </div>
  );
}
