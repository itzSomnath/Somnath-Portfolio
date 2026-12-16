import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, _resetRateLimit } from "@/lib/rate-limit";

describe("rateLimit", () => {
  beforeEach(() => _resetRateLimit());
  it("allows 5 requests per 10 minutes, then blocks with Retry-After", () => {
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(rateLimit("ip", 5, 600_000, t + i).ok).toBe(true);
    const blocked = rateLimit("ip", 5, 600_000, t + 10);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
  });
  it("resets after the window", () => {
    const t = 0 + 5;
    for (let i = 0; i < 6; i++) rateLimit("ip2", 5, 1000, t);
    expect(rateLimit("ip2", 5, 1000, t + 1001).ok).toBe(true);
  });
  it("keys are independent", () => {
    for (let i = 0; i < 6; i++) rateLimit("a", 5, 1000, 10);
    expect(rateLimit("b", 5, 1000, 10).ok).toBe(true);
  });
});
