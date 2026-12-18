import { expect, test } from "@playwright/test";

test.describe("navigation", () => {
  test("desktop Work menu opens with ArrowDown and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop only");
    await page.goto("/");
    const work = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Work" });
    await work.focus();
    await page.keyboard.press("ArrowDown");
    await expect(work).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(":focus")).toHaveAttribute("href", /\/work/);
    await page.keyboard.press("Escape");
    await expect(work).toHaveAttribute("aria-expanded", "false");
    await expect(work).toBeFocused();
  });

  test("mobile menu traps focus, closes on Escape and on navigation", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 25; i++) await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => {
      const a = document.activeElement;
      return !!a && (!!a.closest('[role="dialog"]') || a.getAttribute("aria-label") === "Close menu");
    });
    expect(inside).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    await dialog.getByRole("link", { name: /About/ }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  });
});

test("photography filters update the hash and the visible items", async ({ page }) => {
  await page.goto("/work/photography");
  const pill = page.getByRole("button", { name: "Portraits" });
  await pill.click();
  await expect(pill).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/#portraits$/);
  await expect(page.getByRole("status").filter({ hasText: /Showing \d+/ }).first()).toContainText(/Showing [1-9]/);
  await page.goto("/work/photography#festivals");
  await expect(page.getByRole("button", { name: "Festivals" })).toHaveAttribute("aria-pressed", "true");
});

test("lightbox: keyboard navigation, Escape returns focus", async ({ page }) => {
  await page.goto("/work/photography/sample-festival-series");
  const first = page.getByRole("button", { name: /Open photograph 1/ }).first();
  await first.scrollIntoViewIfNeeded();
  await first.click();
  const dialog = page.getByRole("dialog", { name: /photograph 1 of/ });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: /photograph 2 of/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(first).toBeFocused();
});

test.describe("contact form", () => {
  test("client validation focuses the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
    await page.getByLabel("Email").fill("nope");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
  });

  test("?type= pre-selects the enquiry type", async ({ page }) => {
    await page.goto("/contact?type=photo");
    await expect(page.getByRole("radio", { name: /Photography/ })).toBeChecked();
  });

  const fill = async (page: import("@playwright/test").Page) => {
    await page.getByRole("radio", { name: /Video editing/ }).check({ force: true });
    await page.getByLabel("Name").fill("Asha Roy");
    await page.getByLabel("Email").fill("asha@example.com");
    await page.getByLabel("Message").fill("Could you edit a festival reel for our community group?");
    await page.getByRole("checkbox").check({ force: true });
    await page.waitForTimeout(3100); // minimum fill time
  };

  test("success state (API mocked)", async ({ page }) => {
    await page.route("**/api/contact", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
    await page.goto("/contact");
    await fill(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: /Thank you/ })).toBeVisible();
  });

  test("server failure keeps the text and shows a readable error", async ({ page }) => {
    await page.route("**/api/contact", (r) => r.fulfill({ status: 503, contentType: "application/json", body: '{"error":"Your message couldn’t be sent right now."}' }));
    await page.goto("/contact");
    await fill(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert").filter({ hasText: /\w/ })).toContainText("couldn’t be sent");
    await expect(page.getByLabel("Message")).toHaveValue(/festival reel/);
  });
});

test("video: one muted preview plays on the homepage, nothing plays with reduced motion", async ({ browser }) => {
  // Self-hosted trailers and YouTube previews share one manager: at most one plays, always muted.
  const active = (pg: import("@playwright/test").Page) =>
    pg.evaluate(() => {
      const vids = [...document.querySelectorAll("video")].filter((v) => !v.paused);
      const yt = [...document.querySelectorAll('iframe[src*="youtube-nocookie.com"]')] as HTMLIFrameElement[];
      return { count: vids.length + yt.length, muted: vids.every((v) => v.muted) && yt.every((f) => f.src.includes("mute=1")) };
    });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator('iframe[src*="youtube-nocookie.com"]')).toHaveCount(0);
  await page.getByRole("button", { name: /with sound \(loads YouTube\)/ }).first().scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  await expect.poll(async () => (await active(page)).count, { timeout: 10_000 }).toBe(1);
  expect((await active(page)).muted).toBe(true);
  await ctx.close();

  const reduced = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const p2 = await reduced.newPage();
  await p2.goto("/");
  await p2.getByRole("button", { name: /with sound \(loads YouTube\)/ }).first().scrollIntoViewIfNeeded();
  await p2.mouse.wheel(0, 300);
  await p2.waitForTimeout(1500);
  expect((await active(p2)).count).toBe(0);
  await reduced.close();
});

test("resume offers both CV downloads", async ({ page }) => {
  await page.goto("/resume");
  const downloads = page.getByRole("link", { name: /Download PDF/ });
  await expect(downloads).toHaveCount(2);
  await expect(downloads.nth(0)).toHaveAttribute("href", /somnath-cv-technical\.pdf$/);
  await expect(downloads.nth(1)).toHaveAttribute("href", /somnath-cv-creative\.pdf$/);
});
