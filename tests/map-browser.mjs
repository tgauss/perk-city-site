import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, expect } = require("@playwright/test");
const browser = await chromium.launch({ headless: true });
const base = process.env.PERK_URL || "http://127.0.0.1:3030";
const results = [];
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      permissions: [],
      reducedMotion: "reduce",
    });
    await context.addInitScript(() =>
      localStorage.setItem("perk_analytics_opt_out", "true"),
    );
    await context.route("**/*", (r) =>
      !["GET", "HEAD"].includes(r.request().method()) ||
      /analytics|_vercel\/insights/.test(r.request().url())
        ? r.abort()
        : r.continue(),
    );
    const p = await context.newPage();
    const mapRequests = [];
    p.on("request", (r) => {
      if (r.url().includes("bouldernow.com")) mapRequests.push(r.url());
    });
    await p.goto(base);
    await expect(p.locator(".community-map iframe")).toHaveCount(0);
    if (mapRequests.length) throw Error("Map requested before activation");
    await p.getByRole("button", { name: "Try the interactive map" }).click();
    const close = p.getByRole("button", { name: "Close interactive map" });
    await expect(close).toBeFocused();
    const frame = p.frameLocator(".community-map iframe");
    await frame
      .locator(".map-marker-wrapper")
      .first()
      .waitFor({ timeout: 45000 });
    const policy = await p
      .locator("iframe")
      .evaluate((f) => f.featurePolicy?.allowsFeature("geolocation"));
    if (policy !== false) throw Error("Geolocation not denied");
    await frame.getByRole("button", { name: "Zoom in", exact: true }).click();
    if (width < 760)
      await frame
        .getByRole("button", { name: "Filtered", exact: true })
        .click();
    await frame
      .getByPlaceholder("Search businesses on the map…")
      .filter({ visible: true })
      .fill("OZO");
    await expect(
      frame
        .getByText("OZO Coffee | East Pearl", { exact: true })
        .filter({ visible: true })
        .first(),
    ).toBeVisible({ timeout: 15000 });
    await p.locator(".community-map").screenshot({
      path: fileURLToPath(
        new URL(`../.browser-results/live-map-${width}.png`, import.meta.url),
      ),
    });
    await close.click();
    await expect(p.locator(".community-map iframe")).toHaveCount(0);
    await expect(
      p.getByRole("button", { name: "Try the interactive map" }),
    ).toBeFocused();
    results.push({
      width,
      loaded: true,
      zoom: true,
      search: "OZO",
      geolocationAllowed: policy,
      closed: true,
      focusRestored: true,
    });
    await context.close();
  }
  writeFileSync(
    new URL("../.browser-results/map-review.json", import.meta.url),
    JSON.stringify(results, null, 2),
  );
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
