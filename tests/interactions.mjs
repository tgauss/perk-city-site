import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, expect } = require("@playwright/test");
const browser = await chromium.launch({ headless: true });
const base = process.env.PERK_URL || "http://127.0.0.1:3030";
const results = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    permissions: [],
  });
  await context.route("**/*", (r) =>
    !["GET", "HEAD"].includes(r.request().method()) ? r.abort() : r.continue(),
  );
  const p = await context.newPage();
  await p.goto(base);
  await p.locator("#pipeline").scrollIntoViewIfNeeded();
  await expect(p.locator("#pipeline")).toHaveAttribute("data-playing", "true");
  await p.getByRole("button", { name: "Pause animation" }).click();
  const paused = await p.locator("#pipeline").getAttribute("data-step");
  await p.waitForTimeout(2600);
  await expect(p.locator("#pipeline")).toHaveAttribute("data-step", paused);
  await p.getByRole("button", { name: "Play animation" }).click();
  await expect(p.locator("#pipeline")).toHaveAttribute("data-example", "1", {
    timeout: 20000,
  });
  await p.getByRole("button", { name: "Shreddy’s Tacos" }).click();
  await expect(p.locator("#pipeline")).toHaveAttribute("data-playing", "false");
  await expect(p.locator("#pipeline")).toHaveAttribute("data-step", "3");
  await expect(p.locator("#pipeline")).toContainText("Cowgirl Karaoke");
  results.push({ animation: "rotates examples; pause, resume, pick one" });
  await p.locator("#public-search").fill("coffee");
  await context.route("https://www.bouldernow.com/boulder-co/find?*", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<h1>Read-only navigation destination verified</h1>",
    }),
  );
  await p.getByRole("button", { name: "Search the example community" }).click();
  await expect(p).toHaveURL(
    "https://www.bouldernow.com/boulder-co/find?q=coffee",
  );
  results.push({ search: "GET query preserved" });
  await p.goto(base);
  await p
    .locator("video")
    .evaluate((v) =>
      Promise.race([
        v.play(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Video playback timeout")), 10000),
        ),
      ]),
    );
  await p.waitForTimeout(1000);
  const progress = await p.locator("video").evaluate((v) => ({
    duration: v.duration,
    currentTime: v.currentTime,
    error: v.error?.message,
  }));
  if (progress.currentTime <= 0 || progress.error) throw Error("Video failed");
  await p.locator("video").evaluate((v) => v.pause());
  results.push({ video: progress });
  await p.locator("summary").first().click();
  await expect(p.locator("details").first()).toHaveAttribute("open", "");
  const fill = async () => {
    await p.getByLabel("First name", { exact: true }).fill("Demo");
    await p.getByLabel("Last name", { exact: true }).fill("Person");
    await p
      .getByLabel("Work email", { exact: true })
      .fill("demo@example.invalid");
    await p
      .getByLabel("Organization", { exact: true })
      .fill("Synthetic Chamber");
    await p.locator('select[name="organizationType"]').selectOption("chamber");
    await p.getByLabel("City or community", { exact: true }).fill("Example");
    await p.getByLabel("State or region", { exact: true }).fill("CO");
  };
  await fill();
  let calls = 0;
  await context.route("**/api/pilot-signup", async (r) => {
    calls++;
    await r.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: "Delivery unavailable. Please email Taylor.",
      }),
    });
  });
  await p.getByRole("button", { name: "Request a walkthrough" }).click();
  await expect(p.locator(".inquiry").getByRole("alert")).toContainText(
    "Delivery unavailable",
  );
  await expect(p.getByLabel("Work email", { exact: true })).toHaveValue(
    "demo@example.invalid",
  );
  await context.unroute("**/api/pilot-signup");
  await context.route("**/api/pilot-signup", async (r) => {
    calls++;
    await r.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    });
  });
  await p.getByRole("button", { name: "Request a walkthrough" }).click();
  await expect(p.getByRole("status")).toContainText("Thank you");
  results.push({
    form: "mocked failure retains entries; mocked success confirms; no real emails",
    calls,
  });
  await context.close();
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const n = await nojs.newPage();
  await n.goto(base);
  await expect(
    n.getByRole("button", { name: "Request a walkthrough" }),
  ).toBeDisabled();
  await expect(n.locator(".inquiry noscript a")).toBeVisible();
  await expect(n.locator(".inquiry noscript a")).toHaveAttribute(
    "href",
    "mailto:taylor@perksocial.com",
  );
  results.push({ noJSForm: "disabled with email fallback, POST action" });
  await nojs.close();
  writeFileSync(
    new URL("../.browser-results/interactions.json", import.meta.url),
    JSON.stringify(results, null, 2),
  );
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
