import type { Post } from "@/content/schema";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SOCIAL_NAME, SocialIcon } from "@/components/ui/SocialIcon";

/** Published posts of a project: the cover, the title and a link to each platform. Nothing is embedded. */
export function PostList({ posts }: { posts: Post[] }) {
  const wide = posts.filter((p) => p.cover.w > p.cover.h);
  const tall = posts.filter((p) => p.cover.w <= p.cover.h);
  return (
    <div className="space-y-14">
      {!!tall.length && <PostGrid posts={tall} className="grid-cols-2 lg:grid-cols-4" sizes="(min-width:1024px) 25vw, 50vw" />}
      {!!wide.length && (
        <div>
          <h3 className="t-h3 mb-6">{wide.length > 1 ? "Long videos" : "Long video"}</h3>
          <PostGrid posts={wide} className="sm:grid-cols-2" sizes="(min-width:640px) 50vw, 100vw" />
        </div>
      )}
    </div>
  );
}

function PostGrid({ posts, className, sizes }: { posts: Post[]; className: string; sizes: string }) {
  return (
    <ul className={`grid gap-x-4 gap-y-10 lg:gap-x-6 ${className}`}>
      {posts.map((p) => (
        <li key={p.cover.src} className="flex flex-col">
          <div className="overflow-hidden rounded-card border border-line bg-bg-alt">
            <ResponsiveImage media={p.cover} sizes={sizes} decorative />
          </div>
          <p lang={p.lang} className="mt-4 text-[0.9375rem] font-semibold leading-snug">{p.title}</p>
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
