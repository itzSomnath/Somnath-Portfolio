import { jsonLd } from "@/lib/schema";

/** Structured data written by us (never user input), escaped for safety. */
export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />;
}
