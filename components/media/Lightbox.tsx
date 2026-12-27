"use client";

import { useCallback, useEffect, useRef, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Media } from "@/content/schema";
import { Picture } from "./Picture";
import { avifLoader } from "@/lib/image-loader";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { EditText } from "@/components/ui/EditText";

/**
 * Lightbox (Part 08): calm cream overlay (Warm Cream at 96 %) with a white frame.
 * role="dialog" aria-modal, focus trapped, Esc closes, background scroll locked,
 * ←/→ keys + swipe + on-screen arrows, adjacent images preloaded, filmstrip on desktop.
 * The URL hash (#04) reflects the open photograph so it can be shared.
 * Focus returns to the thumbnail that opened it.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  returnFocusTo,
  title,
}: {
  images: Media[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  returnFocusTo: React.RefObject<HTMLElement | null>;
  title: string;
}) {
  const open = index !== null;
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useFocusTrap(dialog, open, onClose, returnFocusTo, closeBtn);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndex((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, go]);

  useEffect(() => {
    if (index === null) return;
    // Adjacent images are preloaded
    [index - 1, index + 1].forEach((i) => {
      const m = images[(i + images.length) % images.length];
      const img = new window.Image();
      img.src = avifLoader(m.src)?.({ src: m.src, width: 1600 }) ?? m.src;
    });
  }, [index, images]);

  if (!open) return null;
  const m = images[index];
  const n = String(index + 1).padStart(2, "0");
  const total = String(images.length).padStart(2, "0");

  const onTouchStart = (e: TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose(); // swipe down to close
  };

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — photograph ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-[60] flex flex-col bg-bg/[0.96]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
        <p className="t-eyebrow tabular-nums text-ink-2" aria-hidden="true">
          {n} / {total}
        </p>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex size-11 items-center justify-center rounded-control border border-line bg-surface hover:border-taupe"
        >
          <X aria-hidden="true" size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
        <figure className="flex max-h-full max-w-full flex-col items-center">
          <div className="border-[10px] border-surface bg-surface shadow-lift sm:border-[14px]">
            <Picture
              key={m.src}
              src={m.src}
              alt={m.alt}
              width={m.w}
              height={m.h}
              sizes="100vw"
              quality={82}
              className="block h-auto max-h-[calc(100dvh-14rem)] w-auto max-w-[calc(100vw-2.5rem)] object-contain sm:max-h-[calc(100dvh-15rem)] sm:max-w-[calc(100vw-12rem)]"
            />
          </div>
          {(m.caption || m.exif) && (
            <figcaption className="mt-4 flex w-full flex-col gap-1 px-2 text-center sm:flex-row sm:justify-between sm:text-left">
              {m.caption && <span className="text-[0.875rem] text-ink"><EditText text={m.caption} /></span>}
              {m.exif && <span className="t-caption tabular-nums"><EditText text={m.exif} /></span>}
            </figcaption>
          )}
        </figure>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-control border border-line bg-surface hover:border-taupe sm:inline-flex sm:left-6">
              <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-control border border-line bg-surface hover:border-taupe sm:inline-flex sm:right-6">
              <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      {/* Mobile: prev/next row (swipe is primary) */}
      {images.length > 1 && (
        <div className="flex justify-center gap-3 pb-4 sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className="inline-flex size-12 items-center justify-center rounded-control border border-line bg-surface">
            <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="inline-flex size-12 items-center justify-center rounded-control border border-line bg-surface">
            <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* Filmstrip — desktop only */}
      {images.length > 1 && (
        <ul className="rail hidden shrink-0 justify-center gap-2 overflow-x-auto px-6 pb-5 lg:flex" aria-label="All photographs">
          {images.map((img, i) => (
            <li key={img.src + i}>
              <button
                type="button"
                onClick={() => onIndex(i)}
                aria-label={`Show photograph ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`relative block h-14 w-20 overflow-hidden border-2 transition-colors ${i === index ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <Picture src={img.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <span className="sr-only" role="status" aria-live="polite">{`Photograph ${index + 1} of ${images.length}`}</span>
    </div>
  );
}
