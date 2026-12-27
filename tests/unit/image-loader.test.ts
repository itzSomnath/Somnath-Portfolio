import { afterEach, describe, expect, it, vi } from "vitest";

const load = async (base?: string) => {
  vi.resetModules();
  vi.stubEnv("IMG_BASE", base);
  return import("@/lib/image-loader");
};

describe("image loader", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("uses the ready-made files, never the host's image service", async () => {
    const m = await load("/img/abc");
    expect(m.avifLoader("/images/coding/x.webp")!({ src: "/images/coding/x.webp", width: 960 })).toBe("/img/abc/coding/x-960.avif");
    expect(m.default({ src: "/images/coding/x.webp", width: 96 })).toBe("/img/abc/coding/x-640.webp");
    expect(m.default({ src: "/images/coding/x.webp", width: 2560 })).toBe("/img/abc/coding/x-1600.webp");
  });
  it("falls back to the original without a build or for other files", async () => {
    expect((await load(undefined)).avifLoader("/images/x.webp")).toBeNull();
    const m = await load("/img/abc");
    expect(m.avifLoader("/images/logos/x.svg")).toBeNull();
    expect(m.default({ src: "/images/logos/x.svg", width: 96 })).toMatch(/^\/images\/logos\/x\.svg\?w=/);
  });
});
