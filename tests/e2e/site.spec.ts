import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", h1: /Building a Smarter/ },
  { path: "/about", h1: /Curiosity Drives Innovation/ },
  { path: "/solutions", h1: /Technology Solutions/ },
  { path: "/products", h1: /Discover/ },
  { path: "/insights", h1: /Ideas, Insights/ },
  { path: "/contact", h1: /Let.s Build Something/ },
  { path: "/privacy-policy", h1: /Privacy Policy/ },
  { path: "/terms", h1: /Terms/ },
  { path: "/insights/how-artificial-intelligence-is-changing-the-way-we-work", h1: /How Artificial Intelligence/ },
];

for (const p of pages) {
  test(`renders ${p.path} without errors or overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(p.path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(p.h1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("all internal links resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of pages) {
    await page.goto(p.path);
    const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!.split("#")[0]));
    hrefs.forEach((h) => h && seen.add(h));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("unknown route returns 404", async ({ request }) => {
  expect((await request.get("/does-not-exist")).status()).toBe(404);
});

test("SEO files are served", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://vikiora.com/insights/understanding-ai-agents-and-intelligent-automation");
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: https://vikiora.com/sitemap.xml");
  expect((await request.get("/manifest.webmanifest")).status()).toBe(200);
});

test("navigation works on desktop and mobile", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Site navigation" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: /About/ }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About" }).click();
  }
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("h1")).toContainText("Curiosity");
});

test("mobile menu closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("contact form validates and reports honest status", async ({ page }) => {
  await page.goto("/contact?category=software-development");
  await expect(page.getByLabel("Project category")).toHaveValue("software-development");
  await page.getByRole("button", { name: /Send Message/ }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByText("Please enter your email address.")).toBeVisible();

  await page.getByLabel("Full name").fill("Test User");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Subject").fill("Playwright test");
  await page.getByLabel("Message").fill("This is an automated test message.");
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: /Send Message/ }).click();
  // Without RESEND credentials the form must NOT claim success. (Shared test IP may also hit the rate limit.)
  await expect(page.getByRole("alert").filter({ hasText: /not sent|isn't connected|Too many/ })).toBeVisible();
  await expect(page.getByText("Message sent")).toHaveCount(0);
});

test("contact API rejects honeypot and bad input", async ({ request }) => {
  const base = { name: "A", email: "a@b.co", subject: "S", category: "general-enquiry", message: "Long enough text" };
  const bot = await request.post("/api/contact", { data: { ...base, website: "x", startedAt: 0 } });
  expect(bot.status()).toBe(400);
  const bad = await request.post("/api/contact", { data: { ...base, email: "bad", website: "", startedAt: 0 } });
  expect(bad.status()).toBe(422);
});

test("insights search filters articles", async ({ page }) => {
  await page.goto("/insights");
  await expect(page.locator("main article")).toHaveCount(3);
  await page.getByLabel("Search insights").fill("agents");
  await expect(page.locator("main article")).toHaveCount(1);
  await page.locator("main article a").first().click();
  await expect(page).toHaveURL(/understanding-ai-agents/);
  await expect(page.getByRole("heading", { name: "Related articles" })).toBeVisible();
});
