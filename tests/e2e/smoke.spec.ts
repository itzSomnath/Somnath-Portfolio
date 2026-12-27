import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/", "/work", "/work/visual-editing", "/work/photo-editing", "/work/photography", "/work/coding",
  "/work/visual-editing/vijay-saniya-pre-wedding", "/work/visual-editing/the-unheard", "/work/photography/rash-purnima", "/work/photo-editing/durga-puja-clay-to-pandal",
  "/work/coding/ai-video-automation", "/work/coding/seva-setu", "/work/coding/sadhanapath", "/work/coding/somnath-portfolio", "/work/coding/manim-math-animations", "/work/coding/binary-tree-python",
  "/about", "/experience", "/resume", "/contact", "/privacy",
];

test.describe("every page", () => {
  for (const path of ROUTES) {
    test(`${path} renders with one h1, a title, canonical and no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Somnath/i);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
      // images carry alt (decorative ones use alt="")
      expect(await page.locator("img:not([alt])").count()).toBe(0);
      await page.waitForLoadState("networkidle");
      expect(errors.filter((e) => !/Content Security Policy|Report Only/i.test(e))).toEqual([]);
    });
  }
});

test.describe("accessibility (axe, WCAG 2.2 AA)", () => {
  for (const path of ["/", "/work/photography", "/work/coding/somnath-portfolio", "/work/coding/ai-video-automation", "/work/coding/seva-setu", "/about", "/contact", "/resume"]) {
    test(`${path} has no serious violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // Gold section numerals are aria-hidden decoration (Part 02: gold is decorative only),
      // which WCAG 1.4.3 exempts; everything else must meet AA contrast.
      const r = await new AxeBuilder({ page }).exclude(".t-num").exclude(".decor-num").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      const serious = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    });
  }
});

test("skip link is the first tab stop and jumps to main", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("unknown pages show the 404 page and are not indexed", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/work/photography/not-a-project");
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
});

test("SEO files", async ({ request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sm = await (await request.get("/sitemap.xml")).text();
  expect(sm).toContain("/work/photography");
  expect(sm).not.toContain("/dev/");
  expect(sm).not.toContain("/cv/print");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toBe("image/png");
});

test("security headers", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
  const api = await request.get("/api/contact");
  expect(api.status()).toBe(405);
});
