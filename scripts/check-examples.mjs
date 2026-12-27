// Usage: node scripts/check-examples.mjs http://127.0.0.1:3826
import { chromium, expect } from "@playwright/test";
import projectRoles from "../src/content/project-roles.json" with { type: "json" };

const baseURL = process.argv[2] ?? "http://127.0.0.1:3826";
const checks = {
  async "forecasting-bot"(panel) {
    const result = panel.getByRole("status");
    await expect(result).toContainText("0.2100");
    const games = panel.locator(".fc-games button");
    await games.evaluateAll((buttons) =>
      buttons.forEach((button) => button.click()),
    );
    await expect(panel.locator(".fc-scoreline")).toContainText(
      "3 wins · 7 losses",
    );
    await expect(result).toContainText("0.3700");
    await panel.getByRole("slider").press("End");
    await expect(result).toContainText("0.7000");
    const third = panel.getByRole("button", { name: "Game 3, home win" });
    await third.press("Space");
    await expect(result).toContainText("0.8000");
    await third.press("Space");
    await expect(result).toContainText("0.7000");
  },
  async khanpanion(panel) {
    await panel.getByRole("button", { name: "Show hint" }).click();
    await panel.getByRole("button", { name: /^−/ }).click();
    await expect(panel).toContainText("0 of 2");
    await panel.getByRole("button", { name: /Next problem/ }).click();
    await panel.getByRole("button", { name: /^−/ }).click();
    await expect(panel).toContainText("1 of 2");
    await panel.getByRole("button", { name: /Next problem/ }).click();
    await expect(panel.locator(".equation")).toHaveText("(x − 2)(x + 3) = 0");
    await panel.getByRole("button", { name: "2, −3", exact: true }).click();
    await expect(panel).toContainText("2 of 2");
  },
  async egovmed(panel) {
    await panel.getByLabel("Offline").check();
    await panel.getByRole("button", { name: /Book a sample/ }).click();
    await expect(panel).toContainText("Delivery failed");
    await expect(panel).toContainText("Booked");
    await panel.getByLabel("Working").check();
    await expect(panel).toContainText("Sent");
    await expect(panel).toContainText("Booked");
  },
  async "tumbang-preso"(panel) {
    const simulate = panel.getByRole("button", { name: "Throw", exact: true });
    await simulate.click();
    await expect(panel.getByRole("status")).toContainText("hit");
    await panel.getByRole("button", { name: "20 Hz" }).click();
    await simulate.click();
    await expect(panel.getByRole("status")).toContainText("samples missed");
  },
  async "chip-8-emulator"(panel) {
    await panel.getByRole("slider").press("Home");
    const lit = panel.locator('[data-lit="true"]');
    await expect(lit).toHaveCount(0);
    await expect(panel).toContainText("VF = 1");
    await panel.getByRole("button", { name: "Draw again" }).click();
    await expect(lit).toHaveCount(30);
    await expect(panel).toContainText("VF = 0");
  },
  async "glycoswarm-ai"(panel) {
    const switches = panel.getByRole("switch");
    await switches.first().press("Space");
    await expect(panel.getByRole("status")).toContainText("GLM");
    await switches.last().press("Space");
    await expect(panel.getByRole("status")).toContainText("No result");
    await panel.getByRole("button", { name: "Restore all models" }).click();
    await expect(switches.first()).toBeChecked();
  },
  async "knee-mri-reader"(panel) {
    await panel.getByRole("button", { name: "Axial" }).click();
    const plane = panel.locator(".orientation-details strong");
    await expect(plane).toHaveText("Axial");
    await panel.getByRole("slider").press("End");
    await expect(plane).toHaveText("Sagittal");
  },
  async "heart-disease-prediction"(panel) {
    const probability = panel.locator(".curve-readout strong");
    await expect(probability).toHaveText("53.7%");
    await panel.getByRole("slider").press("Home");
    await expect(probability).toHaveText("74.0%");
    await expect(panel.locator(".curve-readout b")).toHaveText("+20.3");
    await panel.getByRole("button", { name: "Restore original" }).click();
    await expect(probability).toHaveText("53.7%");
  },
};

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width > 700 ? 900 : 844 });
    await page.goto("/work");
    const products = await page
      .locator(".catalog .cover")
      .evaluateAll((cards) =>
        Object.fromEntries(
          cards.map((card) => [
            card.querySelector("h2 a").pathname.split("/").pop(),
            card.querySelector(".cover-demo").getAttribute("href"),
          ]),
        ),
      );
    expect(Object.keys(products).sort()).toEqual(Object.keys(checks).sort());
    expect(products["forecasting-bot"]).toBe(
      "/work/forecasting-bot#experiment",
    );
    expect(products["glycoswarm-ai"]).toContain("?run=1");
    expect(products["chip-8-emulator"]).toBe("/chip8/index.html");
    expect(products["tumbang-preso"]).toBeNull();
    const video = page.locator(".tump .cover-demo");
    if (width === 390) await video.tap();
    else await video.press("Enter");
    await expect(page.locator(".match-clip[open] video")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".match-clip[open]")).toHaveCount(0);

    await page.goto("/experience");
    // Employer work is described in text. No internal product demo or preview.
    const employer = page.locator("#pcx");
    await expect(employer.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(
      employer.locator("a, form, iframe, video, canvas, button"),
    ).toHaveCount(0);
    await expect(employer.locator("img")).toHaveCount(1);
    await expect(employer.locator("img")).toHaveAttribute("alt", "PC Express");

    for (const [slug, check] of Object.entries(checks)) {
      // The secondary link goes to the exercise. The primary one opens the product.
      const path = "/work/" + slug;
      await page.goto(path);
      if (slug !== "forecasting-bot" && slug !== "tumbang-preso") {
        expect(products[slug]).not.toContain("#");
        await expect(page.locator(".scene a.launch")).toHaveAttribute(
          "href",
          products[slug],
        );
      }
      const link = page.locator(".inside");
      if (width === 390) await link.tap();
      else await link.press("Enter");
      const id =
        slug === "tumbang-preso"
          ? "#s03"
          : slug === "glycoswarm-ai"
            ? "#s01"
            : "#experiment";
      await page.waitForURL(path + id);
      const credit = page.locator(".project-role");
      await expect(credit).toHaveText(projectRoles[slug]);
      await expect(credit).toBeVisible();
      const panel = page.locator(id);
      await expect(panel).toBeInViewport();
      await check(panel);
      await expect(
        page.getByRole("navigation", { name: "More projects" }),
      ).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      console.log(width, slug, "passed");
    }
  }
  expect(errors).toEqual([]);
} finally {
  await browser.close();
}
