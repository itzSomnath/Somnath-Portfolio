import facts from "@/content/generated/github-facts.json";

/**
 * Build-time GitHub facts (Part 10): primary language, last push, stars — fetched
 * by `npm run github:facts` into content/generated/github-facts.json.
 * No runtime API calls from visitors' browsers; no token ever reaches the client.
 */
export type GithubFacts = { language?: string | null; pushedAt?: string; stars?: number; description?: string | null; htmlUrl?: string };

const DATA = facts as Record<string, GithubFacts>;

export function getGithubFacts(repo?: string): GithubFacts | null {
  if (!repo) return null;
  return DATA[repo] ?? null;
}
