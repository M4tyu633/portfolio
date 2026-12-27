// Render the idle frames with the same code that draws the live scene.
// The browser needs only the untouched background and a small transparent layer.
import { chromium } from "playwright";
import fs from "node:fs/promises";
import sharp from "sharp";
const base = "http://127.0.0.1:3826";
const dir = "public/scenes/still";
await fs.mkdir(dir, { recursive: true });
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  const index = await p.goto(base + "/work", { waitUntil: "domcontentloaded" });
  if (!index.ok()) throw Error("Start the local site first");
  const urls = await p
    .locator(".catalog article:has(.scene-preview) h2 a")
    .evaluateAll((links) => links.map((a) => a.pathname));
  if (urls.length !== 4) throw Error("Unexpected project count");
  await p.route("**/scenes/still/*.png", (r) => r.fulfill({ status: 204 }));
  for (const url of urls) {
    const res = await p.goto(base + url, { waitUntil: "domcontentloaded" });
    if (!res.ok()) throw Error(url);
    const canvas = p.locator(".drawing canvas[data-ready]");
    await canvas.waitFor({ timeout: 8000 });
    const [file, layer] = await canvas.evaluate((c) => {
      const root = c.parentElement,
        img = root.querySelector("img"),
        stack = document.createElement("canvas");
      stack.width = img.naturalWidth;
      stack.height = img.naturalHeight;
      const context = stack.getContext("2d");
      for (const part of Array.from(
        root.querySelectorAll("canvas"),
      ).reverse()) {
        context.drawImage(part, Number(part.dataset.x), Number(part.dataset.y));
      }
      return [
        img.getAttribute("src").split("/").pop(),
        stack.toDataURL().split(",")[1],
      ];
    });
    if (!/^[a-z]+\.png$/.test(file)) throw Error(file);
    await sharp(Buffer.from(layer, "base64"))
      .png({ palette: true, effort: 10 })
      .toFile(dir + "/" + file);
    console.log(file, "captured");
  }
  await p.close();
} finally {
  await b.close();
}
