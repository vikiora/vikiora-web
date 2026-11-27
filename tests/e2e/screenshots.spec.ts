import { test } from "@playwright/test";

/**
 * Visual review helper — captures full-page screenshots at representative
 * viewports. Run with: npx playwright test tests/e2e/screenshots.spec.ts --project=desktop
 * Skipped unless SCREENSHOTS=1.
 */
const viewports = [
  { name: "375", width: 375, height: 812 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1440", width: 1440, height: 900 },
];
const routes = ["/", "/about", "/solutions", "/products", "/insights", "/contact", "/terms",
  "/insights/understanding-ai-agents-and-intelligent-automation"];

test.skip(!process.env.SCREENSHOTS, "Set SCREENSHOTS=1 to capture screenshots");

for (const vp of viewports) {
  for (const route of routes) {
    test(`screenshot ${route} @${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route);
      // Scroll through to trigger in-view reveals.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);
      const slug = route === "/" ? "home" : route.replaceAll("/", "_").slice(1);
      await page.screenshot({ path: `test-results/shots/${vp.name}-${slug}.png`, fullPage: true });
    });
  }
}
