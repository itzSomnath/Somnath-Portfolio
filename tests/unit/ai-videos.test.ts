import fs from "node:fs";
import { describe, expect, it } from "vitest";
import videos from "@/content/generated/ai-videos.json";
import { PostSchema } from "@/content/schema";

/** Guards the list that scripts/sync-videos.mjs publishes without anybody looking */
describe("AI Video Automation: the video list", () => {
  it("has 1 to 10 valid videos, each once", () => {
    expect(videos.length).toBeGreaterThan(0);
    expect(videos.length).toBeLessThanOrEqual(10);
    for (const v of videos) expect(() => PostSchema.parse(v)).not.toThrow();
    expect(new Set(videos.map((v) => v.links[0].href)).size).toBe(videos.length);
  });
  it("links only YouTube and Instagram, and every cover exists", () => {
    for (const v of videos) {
      for (const l of v.links) expect(l.href).toMatch(/^https:\/\/www\.(youtube\.com\/(shorts\/|watch\?v=)[\w-]{11}|instagram\.com\/reel\/[\w-]+\/)$/);
      expect(fs.existsSync("public" + v.cover.src), v.cover.src).toBe(true);
    }
  });
});
