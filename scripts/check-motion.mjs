// Exercise real motion and interaction states against a running production build.
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const base = process.argv[2] || "http://127.0.0.1:3826";
const engine = process.argv.includes("--webkit") ? webkit : chromium;
const browser = await engine.launch();
const errors = [];
try {
  const p = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  p.setDefaultTimeout(10000);
  p.on("pageerror", (err) => errors.push(err.message));
  const find = (s) => p.locator(s).first();
  const sample = async (selector) =>
    find(selector).evaluate((el) => {
      const s = getComputedStyle(el);
      return [
        s.transform,
        s.translate,
        s.opacity,
        s.top,
        s.strokeDashoffset,
      ].join("|");
    });
  async function motion(selector, moves = true) {
    // Wait for the renderer to commit a pause before sampling frames.
    await find(selector).evaluate(async (el) => {
      await Promise.all(el.getAnimations().map((a) => a.ready));
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    });
    const before = await sample(selector);
    if (moves) {
      await p.waitForFunction(
        ({ selector, before }) => {
          const s = getComputedStyle(document.querySelector(selector));
          return (
            [
              s.transform,
              s.translate,
              s.opacity,
              s.top,
              s.strokeDashoffset,
            ].join("|") !== before
          );
        },
        { selector, before },
        { timeout: 3200 },
      );
    } else {
      await p.waitForTimeout(320);
      assert.equal(
        await sample(selector),
        before,
        selector + " should be still",
      );
    }
  }
  const go = async (path) => {
    const r = await p.goto(base + path, {
      waitUntil: "domcontentloaded",
      timeout: 35000,
    });
    assert(r?.ok());
    await p.waitForSelector('.bay-control[data-motion="playing"]', {
      state: "attached",
    });
    await p.waitForTimeout(810);
  };
  await go("/");
  await motion(".ml-train");
  await find(".ml-motion").click();
  await motion(".ml-train", false);
  await find(".ml-view button:last-child").click();
  await find(".ml-story-photo").waitFor();
  await find(".bay-control").scrollIntoViewIfNeeded();
  await p.waitForTimeout(250);
  await motion(".bay-ferry", false);
  await find(".bay-control").click();
  await motion(".bay-ferry");
  await find(".ml-utilities .ml-get").scrollIntoViewIfNeeded();
  await find(".ml-motion").click();
  await find('#ml-nav a[href="/work"]').click();
  await p.waitForURL(base + "/work");
  await find('.stop[data-motion="paused"]').waitFor();
  await motion(".device", false);
  await find(".stop").click();
  for (const index of [2, 3, 1, 0]) {
    const target = find(".filters button:nth-child(" + (index + 1) + ")");
    await target.click();
    await p.waitForTimeout(560);
    assert.equal(await target.getAttribute("aria-pressed"), "true");
    const titles = await p
      .locator(".catalog article:visible h2")
      .allInnerTexts();
    assert(
      index ? titles.length > 0 && titles.length < 8 : titles.length === 8,
    );
    assert.equal(new Set(titles).size, titles.length);
  }
  for (const [slug, s] of [
    ["khanpanion", ".buddy"],
    ["egovmed", ".device"],
    ["tumbang-preso", ".flags b"],
    ["forecasting-bot", ".court-route"],
    ["chip-8-emulator", ".ball:not(.trail)"],
    ["glycoswarm-ai", ".sparkline"],
    ["knee-mri-reader", ".beam"],
    ["heart-disease-prediction", ".trace"],
  ]) {
    await go("/work/" + slug);
    await motion(s);
    await find(".stop").click();
    await find('.stop[data-motion="paused"]').waitFor();
    await motion(s, false);
    console.log(slug, "animated and paused");
  }
  await p.setViewportSize({ width: 375, height: 812 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(base + "/", { waitUntil: "load", timeout: 35000 });
  await p.waitForTimeout(550);
  await motion(".ml-train", false);
  await find(".ml-motion").click();
  await motion(".ml-train");
  await find(".ml-motion").click();
  await find(".bay-control").scrollIntoViewIfNeeded();
  await motion(".bay-ferry", false);
  await find(".ml-end a:last-child").click();
  await p.waitForFunction(() => scrollY < 3);
  assert.deepEqual(errors, []);
  assert.equal(p.context().pages().length, 1);
  await p.close();
  console.log(
    "Navigation, filtering, cross-page pause, footer and reduced motion passed",
  );
} finally {
  await browser.close();
}
