/**
 * Pure video-wall logic (Part 07) — kept free of React/DOM so it can be unit tested.
 */

export type Candidate = {
  id: string;
  /** IntersectionObserver ratio (0–1) */
  ratio: number;
  /** distance from element centre to viewport centre, in px */
  distance: number;
  /** "auto" plays when ≥ 60 % visible; "hover" only on hover/tap/focus; "manual" only on click */
  mode: "auto" | "hover" | "manual";
};

export const PLAY_THRESHOLD = 0.6;
/** A video the visitor started keeps playing until it is mostly out of view */
export const PINNED_KEEP_THRESHOLD = 0.25;

/**
 * Returns the id of the ONE video that should play, or null.
 * - A pinned (user-started) video wins while it stays ≥ 25 % visible.
 * - Otherwise: the "auto" video ≥ 60 % visible that is closest to the viewport centre.
 * - Nothing autoplays when `limited` (Save-Data, 2g/3g, reduced motion).
 */
export function chooseActive(candidates: Candidate[], pinnedId: string | null, limited: boolean): string | null {
  if (pinnedId) {
    const pinned = candidates.find((c) => c.id === pinnedId);
    if (pinned && pinned.ratio >= PINNED_KEEP_THRESHOLD) return pinnedId;
  }
  if (limited) return null;
  const eligible = candidates
    .filter((c) => c.mode === "auto" && c.ratio >= PLAY_THRESHOLD)
    .sort((a, b) => a.distance - b.distance);
  return eligible[0]?.id ?? null;
}

/** "0:08" style time label */
export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Screen-reader value text for the scrubber: "8 of 21 seconds" */
export function scrubberText(current: number, duration: number): string {
  return `${Math.round(current)} of ${Math.round(duration)} seconds`;
}

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** Constrained visitors get posters instead of autoplay. */
export function isLimitedEnvironment(opts: { reducedMotion: boolean; connection?: NetworkInfo | null }): boolean {
  if (opts.reducedMotion) return true;
  const c = opts.connection;
  if (!c) return false;
  if (c.saveData) return true;
  return ["slow-2g", "2g", "3g"].includes(c.effectiveType ?? "");
}

/** True when a video is hosted on YouTube or Instagram rather than self-hosted (server-safe). */
export const isEmbedded = (v?: { src?: string; youtubeId?: string; instagramId?: string }) => !!v && !v.src && !!(v.youtubeId || v.instagramId);
