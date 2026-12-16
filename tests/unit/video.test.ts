import { describe, expect, it } from "vitest";
import { chooseActive, formatTime, isLimitedEnvironment, scrubberText } from "@/lib/video";

const c = (id: string, ratio: number, distance: number, mode: "auto" | "hover" | "manual" = "auto") => ({ id, ratio, distance, mode });

describe("chooseActive (one video at a time)", () => {
  it("plays the auto video closest to centre that is ≥ 60 % visible", () => {
    expect(chooseActive([c("a", 0.9, 300), c("b", 0.7, 50), c("c", 0.5, 0)], null, false)).toBe("b");
  });
  it("never autoplays hover/manual videos", () => {
    expect(chooseActive([c("a", 1, 0, "hover"), c("b", 1, 0, "manual")], null, false)).toBeNull();
  });
  it("keeps a user-started video while ≥ 25 % visible", () => {
    expect(chooseActive([c("a", 1, 0), c("p", 0.3, 400, "manual")], "p", false)).toBe("p");
    expect(chooseActive([c("a", 1, 0), c("p", 0.1, 400, "manual")], "p", false)).toBe("a");
  });
  it("does not autoplay in limited environments, but honours a user play", () => {
    expect(chooseActive([c("a", 1, 0)], null, true)).toBeNull();
    expect(chooseActive([c("a", 1, 0)], "a", true)).toBe("a");
  });
});

describe("time helpers", () => {
  it("formats", () => {
    expect(formatTime(8)).toBe("0:08");
    expect(formatTime(75.9)).toBe("1:15");
    expect(formatTime(NaN)).toBe("0:00");
    expect(scrubberText(8.2, 21)).toBe("8 of 21 seconds");
  });
  it("detects constrained environments", () => {
    expect(isLimitedEnvironment({ reducedMotion: true })).toBe(true);
    expect(isLimitedEnvironment({ reducedMotion: false, connection: { saveData: true } })).toBe(true);
    expect(isLimitedEnvironment({ reducedMotion: false, connection: { effectiveType: "3g" } })).toBe(true);
    expect(isLimitedEnvironment({ reducedMotion: false, connection: { effectiveType: "4g" } })).toBe(false);
    expect(isLimitedEnvironment({ reducedMotion: false })).toBe(false);
  });
});
