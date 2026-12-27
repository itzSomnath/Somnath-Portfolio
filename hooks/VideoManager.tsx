"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { chooseActive, isLimitedEnvironment, type Candidate } from "@/lib/video";

/**
 * One manager, one observer, one active video (Part 07).
 *  - IntersectionObserver (thresholds 0/.25/.6/1, rootMargin 200px) tracks every registered video
 *  - Only the closest "auto" video ≥ 60 % visible plays; everything else shows its poster
 *  - An "auto" video starts after it has been the chosen one for SETTLE_MS: scrolling past loads nothing
 *  - Sources attach when a video starts and are released when far away
 *  - Page Visibility: hidden tab pauses everything
 *  - Starting a video re-mutes any other unmuted video
 */

const SETTLE_MS = 400;

type Entry = {
  id: string;
  el: HTMLElement; // the observed frame
  mode: Candidate["mode"];
  ratio: number;
  near: boolean;
  setNear: (near: boolean) => void;
  setActive: (active: boolean) => void;
  mute: () => void;
};

type Ctx = {
  register: (e: Omit<Entry, "ratio" | "near">) => () => void;
  /** User asked this video to play (click, tap, hover, keyboard) */
  requestPlay: (id: string) => void;
  /** User paused it: unpin so nothing restarts it automatically */
  release: (id: string) => void;
  /** This video was unmuted — re-mute all others */
  unmuted: (id: string) => void;
  limited: boolean;
  activeId: string | null;
};

const VideoCtx = createContext<Ctx | null>(null);

export function useVideoManager(): Ctx {
  const ctx = useContext(VideoCtx);
  if (!ctx) throw new Error("Video components must be inside <VideoManagerProvider>");
  return ctx;
}

export function VideoManagerProvider({ children }: { children: ReactNode }) {
  const entries = useRef(new Map<string, Entry>());
  const pinned = useRef<string | null>(null);
  const userPaused = useRef(new Set<string>());
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  const [limited, setLimited] = useState(false);
  const limitedRef = useRef(false);
  const io = useRef<IntersectionObserver | null>(null);
  const raf = useRef(0);
  const settle = useRef<{ id: string; timer: number } | null>(null);

  const apply = useCallback((next: string | null) => {
    if (activeRef.current === next) return;
    activeRef.current = next;
    setActiveId(next);
    entries.current.forEach((e) => e.setActive(e.id === next));
  }, []);

  /** Null, the playing video and a video the visitor started apply at once; a new "auto" video has to settle */
  const choose = useCallback((next: string | null) => {
    if (next && settle.current?.id === next && next !== pinned.current) return;
    if (settle.current) clearTimeout(settle.current.timer);
    settle.current = null;
    if (!next || next === activeRef.current || next === pinned.current) return apply(next);
    apply(null);
    const start = () => {
      settle.current = null;
      if (!document.hidden && entries.current.has(next) && !userPaused.current.has(next)) apply(next);
    };
    settle.current = { id: next, timer: window.setTimeout(start, SETTLE_MS) };
  }, [apply]);

  const evaluate = useCallback(() => {
    if (typeof document !== "undefined" && document.hidden) return choose(null);
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const candidates: Candidate[] = [];
    entries.current.forEach((e) => {
      if (userPaused.current.has(e.id) && pinned.current !== e.id) return;
      const r = e.el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - vw / 2;
      const dy = r.top + r.height / 2 - vh / 2;
      candidates.push({ id: e.id, ratio: e.ratio, distance: Math.hypot(dx, dy), mode: e.mode });
    });
    choose(chooseActive(candidates, pinned.current, limitedRef.current));
  }, [choose]);

  const schedule = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(evaluate);
  }, [evaluate]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string; addEventListener?: (t: string, f: () => void) => void; removeEventListener?: (t: string, f: () => void) => void } }).connection;
    const update = () => {
      const l = isLimitedEnvironment({ reducedMotion: mq.matches, connection: conn ?? null });
      limitedRef.current = l;
      setLimited(l);
      schedule();
    };
    update();
    mq.addEventListener("change", update);
    conn?.addEventListener?.("change", update);

    io.current = new IntersectionObserver(
      (list) => {
        for (const item of list) {
          const id = (item.target as HTMLElement).dataset.videoId!;
          const e = entries.current.get(id);
          if (!e) continue;
          e.ratio = item.intersectionRatio;
          // PAUSED → re-enters view → can autoplay again
          if (item.intersectionRatio === 0) userPaused.current.delete(id);
          const near = item.isIntersecting;
          if (near !== e.near) {
            e.near = near;
            e.setNear(near);
          }
        }
        schedule();
      },
      { threshold: [0, 0.25, 0.6, 1], rootMargin: "200px 0px 200px 0px" },
    );
    entries.current.forEach((e) => io.current!.observe(e.el));

    const onVis = () => (document.hidden ? choose(null) : schedule());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      mq.removeEventListener("change", update);
      conn?.removeEventListener?.("change", update);
      io.current?.disconnect();
      io.current = null;
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf.current);
      choose(null);
    };
  }, [choose, schedule]);

  const register = useCallback<Ctx["register"]>(
    (e) => {
      const entry: Entry = { ...e, ratio: 0, near: false };
      entries.current.set(e.id, entry);
      e.el.dataset.videoId = e.id;
      io.current?.observe(e.el);
      return () => {
        io.current?.unobserve(e.el);
        entries.current.delete(e.id);
        if (pinned.current === e.id) pinned.current = null;
        if (activeRef.current === e.id) apply(null);
      };
    },
    [apply],
  );

  const requestPlay = useCallback(
    (id: string) => {
      pinned.current = id;
      userPaused.current.delete(id);
      const e = entries.current.get(id);
      if (e && !e.near) {
        e.near = true;
        e.setNear(true);
      }
      // a user-started video counts as visible enough even if the observer hasn't fired yet
      if (e && e.ratio < 0.25) e.ratio = 0.25;
      evaluate();
    },
    [evaluate],
  );

  const release = useCallback(
    (id: string) => {
      if (pinned.current === id) pinned.current = null;
      userPaused.current.add(id);
      if (activeRef.current === id) apply(null);
    },
    [apply],
  );

  const unmuted = useCallback((id: string) => {
    entries.current.forEach((e) => e.id !== id && e.mute());
  }, []);

  const value = useMemo(() => ({ register, requestPlay, release, unmuted, limited, activeId }), [register, requestPlay, release, unmuted, limited, activeId]);
  return <VideoCtx.Provider value={value}>{children}</VideoCtx.Provider>;
}
