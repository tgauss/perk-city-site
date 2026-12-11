import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, expect } = require("@playwright/test");
const out = new URL("../.browser-results/", import.meta.url);
const base = process.env.PERK_URL || "http://127.0.0.1:3030";
const browser = await chromium.launch({ headless: true });
const results = [];
mkdirSync(out, { recursive: true });
try {
  for (const width of [1440, 390, 360, 430, 768, 1024]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      permissions: [],
      reducedMotion: "reduce",
    });
    await context.route("**/*", (r) =>
      !["GET", "HEAD"].includes(r.request().method()) ||
      /\/(_vercel|_next-live)\//.test(r.request().url())
        ? r.abort()
        : r.continue(),
    );
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveText("Your city,live.");
    for (const img of await page.locator("img:visible").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) => i.decode().catch(() => {}));
    }
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      throw Error("Overflow " + width);
    const broken = await page
      .locator("img:visible")
      .evaluateAll((is) => is.filter((i) => !i.naturalWidth).map((i) => i.src));
    if (broken.length) throw Error("Broken images " + broken);
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: fileURLToPath(new URL(`page-${width}.png`, out)),
      fullPage: true,
    });
    for (const id of ["tour-guide", "tour-search", "tour-events"])
      await expect(page.locator("#" + id)).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Try the interactive map" }),
    ).toBeEnabled();
    await expect(page.locator(".community-map iframe")).toHaveCount(0);
    if (width === 1440 || width === 390) {
      for (const id of [
        "community-map",
        "how-it-works",
        "experience",
        "community-photos",
        "owners",
        "pilot-signup",
      ]) {
        await page.locator("#" + id).scrollIntoViewIfNeeded();
        await page.screenshot({
          path: fileURLToPath(new URL(`${id}-${width}.png`, out)),
        });
      }
    }
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    const axe = await page.evaluate(
      async () =>
        await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        }),
    );
    if (errors.length || axe.violations.length)
      throw Error(
        JSON.stringify({
          width,
          errors,
          violations: axe.violations.map((v) => v.id),
        }),
      );
    results.push({
      width,
      errors,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
    await context.close();
  }
  const nojs = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 900 },
  });
  const p = await nojs.newPage();
  await p.goto(base);
  for (const id of ["tour-guide", "tour-search", "tour-events"])
    await expect(p.locator("#" + id)).toBeVisible();
  await expect(p.locator(".map-invitation noscript a")).toBeVisible();
  await expect(
    p.getByRole("button", { name: "Try the interactive map" }),
  ).toBeDisabled();
  results.push({ noJS: "all product views visible" });
  await nojs.close();
  writeFileSync(new URL("review.json", out), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
