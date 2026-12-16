"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Subtle parallax (Part 16 #5): ≤ 24px translate, desktop only (≥ 1024px),
 * disabled for reduced motion. Used on the hero portrait and one band only.
 */
export function Parallax({ children, max = 24, className = "" }: { children: ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mqDesktop.matches || mqReduce.matches) {
        el.style.transform = "";
        return;
      }
      const r = el.parentElement!.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 (entering bottom) … 1 (leaving top)
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      el.style.transform = `translate3d(0, ${(-p * max).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mqReduce.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mqReduce.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [max]);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
