import type { Post } from "@/content/schema";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SOCIAL_NAME, SocialIcon } from "@/components/ui/SocialIcon";

/** Published posts of a project: the cover, the title and a link to each platform. Nothing is embedded. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
      {posts.map((p) => (
        <li key={p.title} className="flex flex-col">
          <div className="overflow-hidden rounded-card border border-line bg-bg-alt">
            <ResponsiveImage media={p.cover} sizes="(min-width:1024px) 25vw, 50vw" decorative />
          </div>
          <h3 lang={p.lang} className="mt-4 text-[0.9375rem] font-semibold leading-snug">{p.title}</h3>
          <ul className="mt-auto flex gap-3 pt-4">
            {p.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} on ${SOCIAL_NAME[l.kind]} (opens in a new tab)`}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent-text"
                >
                  <SocialIcon kind={l.kind} />
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
