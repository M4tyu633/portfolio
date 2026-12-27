// Run against a local production preview after updating artwork or award photos.
// Reuse the site's own pixel scenes, typography and event photographs.
import { chromium } from "playwright";
import fs from "node:fs/promises";
const base = process.env.PORTFOLIO_PREVIEW || "http://127.0.0.1:3826";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname))
  throw Error("Use a local preview");
const sections = [
  ["home", "Matthew Labrador", "Software engineering in Manila", "scene"],
  ["work", "Eight projects", "Apps, games and machine learning", "shelf"],
  ["experience", "Experience", "PC Express and NVIDIA Philippines", "board"],
  [
    "about",
    "About me",
    "Computer science at UP Manila",
    "/work/egovmed/pitch.webp",
  ],
  ["awards", "Awards", "Three Grand Champion wins in 2026", "skyline"],
  [
    "gear-up-ncr",
    "Tumbang Preso",
    "Gear Up NCR Esports Game Dev Challenge",
    "/work/tumbang/team-stage.webp",
  ],
  ["egov-hackathon", "eGovMed", "eGov Hackathon PH", "/work/egovmed/team.webp"],
  [
    "khan-academy-education-impact",
    "Khanpanion",
    "Khan Academy Education Impact Challenge",
    "/work/khanpanion/award-cheque.webp",
  ],
];
const browser = await chromium.launch();
try {
  const p = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  });
  await fs.mkdir("public/share", { recursive: true });
  const load = async (route) => {
    let r = await p.goto(base + route, { waitUntil: "domcontentloaded" });
    if (!r.ok()) throw Error(route);
    await p.evaluate(() => document.fonts.ready);
  };
  const shoot = async (key) => {
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.querySelectorAll(".share-stage img"), (i) =>
          i.decode(),
        ),
      );
    });
    await p.locator(".share-stage").screenshot({
      path: "public/share/" + key + ".jpg",
      quality: 94,
      animations: "disabled",
    });
  };
  await load("/work");
  const projects = await p
    .locator(".catalog .cover")
    .evaluateAll((nodes) =>
      nodes.map((n) => [
        n.querySelector("h2 a").getAttribute("href").split("/").pop(),
        n.querySelector("h2").innerText.trim(),
        n.querySelector("p").innerText,
        n.classList[1],
        n.querySelector(":scope > .art")?.outerHTML ?? true,
      ]),
    );
  for (const [key, title, desc, visual, art] of [...projects, ...sections]) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(key))
      continue;
    await load(
      art
        ? "/work"
        : visual === "skyline"
          ? "/awards"
          : visual === "board"
            ? "/experience"
            : visual === "shelf"
              ? "/work"
              : "/",
    );
    if (visual === "skyline")
      await p.waitForFunction(() =>
        document
          .querySelector(".awards-night canvas")
          .getContext("2d")
          .getImageData(0, 0, 420, 154)
          .data.some((v) => v),
      );
    const prints = [];
    if (visual === "shelf") {
      for (const frame of await p
        .locator(".catalog :is(.cover > .art,.cover > .scene-preview)")
        .all()) {
        await frame.scrollIntoViewIfNeeded();
        await frame.evaluate(async (node) =>
          Promise.all(
            [...node.querySelectorAll("img")].map((img) => img.decode()),
          ),
        );
        prints.push(
          "data:image/png;base64," +
            (await frame.screenshot({ animations: "disabled" })).toString(
              "base64",
            ),
        );
      }
    }
    if (visual === "shelf" && prints.length !== 8)
      throw Error("Missing project artwork");
    await p.addStyleTag({
      content: `
    .ml-top, .u-skip, #top{display:none!important}
    .share-stage{z-index:99999;isolation:isolate;position:relative;display:flex;align-items:center;overflow:hidden;background:#0b0c1c;width:1200px;height:630px;font-family:var(--ml-face);color:#fffaf0;letter-spacing:-.05em;padding:72px}
    .share-stage .scene{position:absolute;inset:0;z-index:-2}
    .share-stage .photo{position:absolute;right:0;top:0;width:50%;height:100%;object-fit:cover}
    .share-stage .art,.share-stage .hardware{position:absolute!important;inset:0 0 0 auto!important;width:590px!important;height:630px!important;display:grid;place-items:center;z-index:0}
    .share-stage .art .drawings{width:97%;height:auto}
    .share-stage .art .civicMark{height:92%;width:92%}
    .share-stage .gov .phones{inset:12% 4% 0}
    .share-stage .art .sticker{display:none}
    .share-stage .art .street,.share-stage .photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .share-stage .art .street{object-position:67% 65%}
    .share-stage .print-art{position:absolute;width:576px;right:24px;top:50%;transform:translateY(-50%)}
    .share-stage .print-art img{display:block;width:100%;height:auto;image-rendering:pixelated}
    .share-stage .print-art .layer{position:absolute;inset:0}
    .share-stage .print-art .scan{position:absolute;width:37.5723%;left:54.0462%;top:12.7854%;image-rendering:auto}
    .share-stage .story-card .name{font-size:84px}
    .share-stage .ml-scene{width:1200px;height:630px}
    .share-stage .shelf{position:absolute;right:42px;top:27px;width:492px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .share-stage .shelf img{width:240px;height:135px;border-radius:5px;image-rendering:pixelated}
    .share-stage .pier,.share-stage .desk-print{position:absolute;right:0;top:155px;width:780px;max-width:none;height:auto;image-rendering:pixelated}
    .share-stage .desk-print{width:526px;right:44px;top:225px}
    .share-stage .brand{position:absolute;left:72px;top:56px;display:flex;align-items:center;gap:19px;font-size:27px;letter-spacing:-.03em;color:#fff}
    .share-stage .brand>svg{width:65px}
    .share-stage .label{position:relative;width:570px;z-index:5;padding-top:30px}
    .share-stage .name{font-weight:640;font-size:91px;line-height:.99;letter-spacing:-.065em;text-wrap:balance}
    .share-stage .desc{font-size:33px;line-height:1.28;letter-spacing:-.025em;margin-top:26px;max-width:530px;text-wrap:balance}
    .share-stage .winner{font-size:26px;line-height:1.3;letter-spacing:-.02em;color:#ffd387;margin-bottom:18px;font-weight:640}
   `,
    });
    await p.evaluate(
      ({ key, title, desc, art, visual, won, prints }) => {
        const stage = document.createElement("div");
        stage.className = "share-stage exhibit";
        const brand = document.querySelector(".ml-logo svg").outerHTML;
        const panel = document.createElement("div");
        panel.className = art ? "scene illustrated " + visual : "scene";
        if (typeof art === "string") {
          panel.className = "scene " + visual;
          panel.innerHTML = art;
        } else if (art) {
          const pic = document.createElement("div");
          pic.className = "print-art";
          const add = (src, cls) => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = "";
            img.className = cls;
            pic.append(img);
          };
          add("/scenes/" + visual + ".png", "backdrop");
          add("/scenes/still/" + visual + ".png", "layer");
          if (visual === "mri") add("/work/reader/SAG_FLUID_NOFS.jpg", "scan");
          panel.append(pic);
        } else if (visual === "scene")
          panel.append(document.querySelector(".ml-scene").cloneNode(true));
        else if (visual === "board")
          panel.innerHTML =
            '<img src="/manila/desk.png" class="desk-print" alt="">';
        else if (visual === "skyline") {
          const overlay = document
            .querySelector(".awards-night canvas")
            .toDataURL();
          panel.innerHTML =
            '<img class="pier" src="/manila/pier.png" alt=""/><img class="pier" src="' +
            overlay +
            '" alt=""/>';
        } else if (visual === "shelf")
          panel.innerHTML =
            '<div class="shelf">' +
            prints.map((src) => '<img alt="" src="' + src + '">').join("") +
            "</div>";
        else {
          panel.className = "scene";
          const img = document.createElement("img");
          img.className = "photo";
          img.src = visual;
          panel.append(img);
        }
        stage.append(panel);
        stage.insertAdjacentHTML(
          "beforeend",
          '<div class="brand">' +
            brand +
            (key === "home" ? "" : " Matthew Labrador") +
            '</div><div class="label">' +
            (won ? '<div class="winner">Grand Champion · 2026</div>' : "") +
            '<div class="name"></div><div class="desc"></div></div>',
        );
        if (art) stage.querySelector(".label").classList.add("story-card");
        stage.querySelector(".name").textContent = title;
        stage.querySelector(".desc").textContent =
          key === "forecasting-bot"
            ? "Ranked #1 in back-to-back months in The Forecasters Challenge."
            : desc;
        stage.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        document.body.prepend(stage);

        const label = stage.querySelector(".name");
        if (key === "work") label.style.maxWidth = "410px";
        if (key === "glycoswarm-ai") label.style.whiteSpace = "nowrap";
        let size = art ? 84 : 91;
        while (label.scrollWidth > (art ? 530 : 572) && size > 52)
          label.style.fontSize = --size + "px";
      },
      {
        key,
        title,
        desc,
        art,
        visual,
        prints,
        won: sections.slice(5).some((s) => s[0] === key),
      },
    );
    await shoot(key);
  }
  await p.close();
} finally {
  await browser.close();
}
