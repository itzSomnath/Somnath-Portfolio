"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Media } from "@/content/schema";
import { distribute } from "@/lib/gallery";
import { ResponsiveImage } from "./ResponsiveImage";
import { Lightbox } from "./Lightbox";
import { EditText } from "@/components/ui/EditText";
import { useActiveFilter } from "@/components/ui/Filters";
import { buttonClass } from "@/components/ui/Button";

export type GalleryImage = Media & { category?: string; series?: string };

const DESKTOP_WEIGHTS = [420, 540, 336];
const MOBILE_WEIGHTS = [1, 1];

/**
 * Editorial gallery (Part 08): three unequal columns on desktop (420/540/336), two below
 * 1024px. True aspect ratios — never forced into squares. 24px minimum whitespace.
 * Click or Enter opens the lightbox. Loads 18 at first, then "Load more".
 */
export function Gallery({
  images,
  title,
  syncHash = false,
  pageSize = 18,
  filterable = false,
  layout = "columns",
}: {
  images: GalleryImage[];
  title: string;
  syncHash?: boolean;
  pageSize?: number;
  filterable?: boolean;
  /** "grid": screenshots of one size, the first one across the full width when their number is odd */
  layout?: "columns" | "grid";
}) {
  const filter = useActiveFilterSafe(filterable);
  const visibleSet = useMemo(
    () => images.filter((im) => filter === "all" || im.category === filter),
    [images, filter],
  );
  const [count, setCount] = useState(pageSize);
  const shown = visibleSet.slice(0, count);
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  // Deep link: #04 opens photograph 4
  useEffect(() => {
    if (!syncHash) return;
    const m = window.location.hash.match(/^#(\d{1,3})$/);
    if (m) {
      const i = parseInt(m[1], 10) - 1;
      if (i >= 0 && i < visibleSet.length) {
        // Deep link from the URL hash (external state), read once on mount.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (i >= count) setCount(i + 1);
        setOpen(i);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [syncHash]);

  const setIndex = useCallback(
    (i: number | null) => {
      setOpen(i);
      if (!syncHash) return;
      const url = i === null ? window.location.pathname : `#${String(i + 1).padStart(2, "0")}`;
      window.history.replaceState(null, "", url);
    },
    [syncHash],
  );

  const openAt = (i: number, el: HTMLElement) => {
    opener.current = el;
    openerRef.current = el;
    setIndex(i);
  };

  const desktop = useMemo(() => distribute(shown, DESKTOP_WEIGHTS), [shown]);
  const mobile = useMemo(() => distribute(shown, MOBILE_WEIGHTS), [shown]);

  const tile = ({ item, index }: { item: GalleryImage; index: number }, sizes: string) => (
    <figure key={item.src + index} className="group">
      <button
        type="button"
        onClick={(e) => openAt(index, e.currentTarget)}
        className="block w-full overflow-hidden bg-bg-alt"
        aria-label={`Open ${layout === "grid" ? "picture" : "photograph"} ${index + 1}${item.caption ? `: ${item.caption.replace(/\[EDIT[^\]]*\]/g, "").trim()}` : ""} in lightbox`}
      >
        <ResponsiveImage media={item} sizes={sizes} className="transition-transform duration-[450ms] ease-brand group-hover:scale-[1.03]" />
      </button>
      {item.caption && (
        <figcaption className="t-caption mt-3">
          <EditText text={item.caption} />
        </figcaption>
      )}
    </figure>
  );

  return (
    <div>
      {layout === "grid" && (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {shown.map((item, index) => {
            const wide = index === 0 && shown.length % 2 === 1;
            return (
              <div key={item.src} className={wide ? "sm:col-span-2" : ""}>
                {tile({ item, index }, wide ? "(min-width:1440px) 1344px, 100vw" : "(min-width:640px) 50vw, 100vw")}
              </div>
            );
          })}
        </div>
      )}
      {/* Desktop: 3 asymmetric columns */}
      {layout === "columns" && <div className="hidden gap-6 lg:flex">
        {desktop.map((col, c) => (
          <div key={c} className="flex min-w-0 flex-col gap-10" style={{ flex: `${DESKTOP_WEIGHTS[c]} 1 0` }}>
            {col.map((x) => tile(x, `(min-width:1440px) ${Math.round((DESKTOP_WEIGHTS[c] / 1296) * 1280)}px, ${Math.round((DESKTOP_WEIGHTS[c] / 1296) * 100)}vw`))}
          </div>
        ))}
      </div>}
      {/* Mobile & tablet: 2 columns */}
      {layout === "columns" && <div className="flex gap-4 sm:gap-5 lg:hidden">
        {mobile.map((col, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-6">
            {col.map((x) => tile(x, "50vw"))}
          </div>
        ))}
      </div>}

      {visibleSet.length > count && (
        <div className="mt-12 flex justify-center">
          <button type="button" className={buttonClass("secondary")} onClick={() => setCount((c) => c + pageSize)}>
            Load more photographs ({visibleSet.length - count} more)
          </button>
        </div>
      )}

      <Lightbox images={visibleSet} index={open} onIndex={(i) => setIndex(i)} onClose={() => setIndex(null)} returnFocusTo={openerRef} title={title} />
    </div>
  );
}

function useActiveFilterSafe(enabled: boolean) {
  const f = useActiveFilter();
  return enabled ? f : "all";
}
