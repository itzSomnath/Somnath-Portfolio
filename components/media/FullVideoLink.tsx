import type { Video } from "@/content/schema";

/**
 * Under a self-hosted trailer: a clear way to the full video where it is published
 * (Instagram for the reels). Nothing is shown for videos that already play in full here.
 */
export function FullVideoLink({ video, title, className = "" }: { video?: Video; title: string; className?: string }) {
  if (!video?.src || !video.externalUrl) return null;
  const where = video.instagramId ? "Instagram" : (video.externalLabel?.replace(/^Watch on /, "") ?? "the original post");
  return (
    <a
      href={video.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-9 items-center gap-1.5 text-[0.8125rem] font-medium text-accent-text underline decoration-accent/50 underline-offset-4 hover:decoration-accent ${className}`}
    >
      Watch the full video on {where} <span aria-hidden="true">↗</span>
      <span className="sr-only"> — {title} (opens in a new tab)</span>
    </a>
  );
}
