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
  async function preview(kind, moving) {
    const selector = '.scene-preview[data-scene="' + kind + '"] canvas';
    const canvas = find(selector);
    await canvas.evaluate((c) =>
      c.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    if (moving) await find(selector + "[data-ready]").waitFor();
    await p.waitForTimeout(160);
    const read = () => canvas.evaluate((c) => c.toDataURL());
    const initial = await read();
    if (moving) {
      await p.waitForFunction(
        ({ selector, initial }) =>
          document.querySelector(selector).toDataURL() !== initial,
        { selector, initial },
        { timeout: 3200 },
      );
    } else {
      await p.waitForTimeout(340);
      assert.equal(
        (await read()) === initial,
        true,
        kind + " preview should stay paused",
      );
    }
  }

  // Click the picture, not the title, to catch dead space or a second button
  // accidentally covering the stretched project link.
  async function returnToSelection(card, image, selected) {
    const here = p.url();
    const url = await find(card + " h2 a," + card + " h3 a").evaluate(
      (a) => a.href,
    );
    const picture = find(card + " " + image);
    await picture.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await p.waitForTimeout(200);
    const region = await picture.boundingBox();
    assert(region);
    await p.mouse.click(
      region.x + region.width / 2,
      region.y + region.height / 2,
    );
    await p.waitForURL(url);
    await find(".scene h1").waitFor();
    await p.goBack();
    await p.waitForURL(here);
    await find(selected + '[aria-pressed="true"]').waitFor();
    await picture.waitFor();
    await p.waitForFunction(
      ({ selector, y }) =>
        Math.abs(
          document.querySelector(selector).getBoundingClientRect().top - y,
        ) < 4,
      { selector: card + " " + image, y: region.y },
    );
  }

  await go("/");
  await motion(".ml-train");
  await find(".ml-motion").click();
  await motion(".ml-train", false);
  assert.equal(await p.locator(".ml-poster .gallery-art").count(), 3);
  assert.equal(
    await p.locator(".ml-poster canvas, .fc-feature canvas").count(),
    0,
  );
  for (const kind of [
    ".ml-screen img",
    ".ml-gov img",
    ".ml-tump img",
    ".fc-mini img",
  ]) {
    const original = find(kind);
    await original.scrollIntoViewIfNeeded();
    await original.evaluate((img) => img.decode());
  }
  await find(".ml-view button:last-child").click();
  await find(".ml-story-photo img[data-ready]").waitFor();
  await returnToSelection(
    ".ml-project:first-child",
    ".ml-story-photo",
    ".ml-view button:last-child",
  );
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
  await preview("chip", false);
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
    if (index === 2)
      await returnToSelection(
        ".catalog .chip",
        ".scene-preview",
        ".filters button:nth-child(3)",
      );
  }

  const kinds = await p
    .locator(".catalog .scene-preview")
    .evaluateAll((nodes) => nodes.map((n) => n.dataset.scene));
  assert.deepEqual(kinds.slice().sort(), ["cardio", "chip", "gly", "mri"]);
  assert.equal(await p.locator(".catalog article > .art").count(), 4);
  for (const kind of kinds) await preview(kind, true);
  assert.equal(
    await p.locator(".scene-preview :is(a, button, [tabindex])").count(),
    0,
  );
  console.log(
    "Four original covers and four animated previews leave navigation to the links",
  );

  const slugs = await p
    .locator(".catalog article h2 a")
    .evaluateAll((ns) => ns.map((n) => n.pathname.split("/").pop()));
  assert.equal(slugs.length, 8);
  for (const slug of slugs) {
    await go("/work/" + slug);
    const original = {
      khanpanion: ".scene .buddy",
      egovmed: ".scene .device",
      "tumbang-preso": ".scene .flags b",
      "forecasting-bot": ".scene .fc-ball",
    }[slug];
    if (original) {
      assert.equal(await p.locator(".scene canvas").count(), 0);
      await motion(original);
      await find(".stop").click();
      await find('.stop[data-motion="paused"]').waitFor();
      await motion(original, false);
      console.log(slug, "original artwork and pause passed");
      continue;
    }
    const canvas = find(".drawing canvas[data-ready]");
    await canvas.waitFor();
    const capture = () => canvas.evaluate((c) => c.toDataURL());
    const initial = await capture();
    await p.waitForFunction(
      (still) =>
        document.querySelector(".drawing canvas").toDataURL() !== still,
      initial,
      { timeout: 3000 },
    );
    await find(".stop").click();
    await find('.stop[data-motion="paused"]').waitFor();
    await p.waitForTimeout(100);
    const paused = await capture();
    await p.waitForTimeout(340);
    assert.equal(
      (await capture()) === paused,
      true,
      slug + " should stay paused",
    );
    if (await p.locator(".illustration").count()) {
      await find(".illustration").press("Enter");
      await p.waitForFunction(
        (still) =>
          document.querySelector(".drawing canvas").toDataURL() !== still,
        paused,
        { timeout: 3000 },
      );
    } else if (slug === "knee-mri-reader") {
      await find(".filmnav button:last-child").click();
      await find(".open-film").click();
      assert.match(
        await find("#large-scan").getAttribute("src"),
        /AX_FLUID_FS/,
      );
      await find(".sample-film .filmnav button:first-child").click();
      await p.keyboard.press("Escape");
      assert.equal(
        await find(".filmnav button:first-child").getAttribute("aria-pressed"),
        "true",
      );
    } else {
      assert.deepEqual(
        await p
          .locator(".trace-links a")
          .evaluateAll((links) =>
            links.map((link) =>
              new URL(link.href).searchParams.get("specialist"),
            ),
          ),
        ["renal", "retinal", "neuropathy", "cardiovascular"],
      );
      await find(".branch-list button:nth-child(2)").click();
      assert.match(await find(".signal-reading strong").innerText(), /Retinal/);
    }
    console.log(slug, "animation, pause and interactive state passed");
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

  // Browse from the middle of a long case study using the returning mobile bar.
  await p.goto(base + "/work/khanpanion", {
    waitUntil: "load",
    timeout: 35000,
  });
  await find(".stop").waitFor();
  await p.evaluate(() => scrollTo({ top: 900, behavior: "instant" }));
  await p.waitForFunction(
    () =>
      document.querySelector("#top").dataset.dock === "away" &&
      document.querySelector(".ml-menu").getBoundingClientRect().bottom <= 0,
  );
  await p.evaluate(() => scrollTo({ top: 650, behavior: "instant" }));
  await p.waitForFunction(
    () => document.querySelector(".ml-menu").getBoundingClientRect().top >= 0,
  );
  await find(".ml-menu").click();
  await find('#ml-nav a[href="/about"]').click();
  await p.waitForURL(base + "/about");
  await p.waitForFunction(() => scrollY < 3);
  const between = await find(".stage-album").evaluate((album) => {
    const film = album.querySelector(".stage-film").getBoundingClientRect();
    const strip = album.querySelector(".stage-strip").getBoundingClientRect();
    return (strip.left - film.right) / film.width;
  });
  assert(between >= 0 && between < 0.12, "Photo should fill its column");
  await find(".stage-film").press("ArrowRight");
  await find('.stage-strip button:nth-child(2)[aria-pressed="true"]').waitFor();
  await find(".stage-strip button:nth-child(2)").press("End");
  await find('.stage-strip button:last-child[aria-pressed="true"]').waitFor();
  await find(".ml-menu").click();
  await find('#ml-nav a[href="/awards"]').click();
  await p.waitForURL(base + "/awards");
  await find(".awards-night .stop").waitFor();
  const frame = () =>
    find(".awards-night canvas").evaluate((c) => c.toDataURL());
  const first = await frame();
  await find(".awards-night button:first-child").click();
  const shot = await frame();
  assert.notEqual(first, shot, "Tapping the sky should add a burst");
  await p.waitForTimeout(250);
  assert.equal(await frame(), shot, "Reduced motion keeps a still firework");
  await find(".awards-night .stop").click();
  await p.waitForFunction(
    (shot) =>
      document.querySelector(".awards-night canvas").toDataURL() !== shot,
    shot,
  );
  console.log(
    "Mobile navigation, gallery keys and waterfront interactions passed",
  );
  assert.deepEqual(errors, []);
  assert.equal(p.context().pages().length, 1);
  await p.close();
  console.log(
    "Navigation, filtering, cross-page pause, footer and reduced motion passed",
  );
} finally {
  await browser.close();
}
