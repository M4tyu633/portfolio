// Run against a local production preview after updating artwork or award photos.
// Reuse the site's actual SVG scenes, devices, typography and team photographs.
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
  [
    "awards",
    "Awards",
    "Three Grand Champion wins in 2026",
    "/work/khanpanion/award-stage.webp",
  ],
  [
    "gear-up-ncr",
    "Tumbang Preso",
    "Gear Up NCR Esports Game Dev Challenge",
    "/work/tumbang/gamer-days-match.webp",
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
        n.querySelector(".art").outerHTML,
      ]),
    );
  for (const [key, title, desc, visual, art] of [...projects, ...sections]) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(key))
      continue;
    await load(
      art
        ? "/work"
        : visual === "board"
          ? "/experience"
          : visual === "shelf"
            ? "/work"
            : "/",
    );
    await p.addStyleTag({
      content: `
    .ml-top, .u-skip, #top{display:none!important}
    .share-stage{z-index:99999;isolation:isolate;position:relative;display:flex;align-items:center;overflow:hidden;background:#0b1026;width:1200px;height:630px;font-family:var(--ml-face);color:#fffaf0;letter-spacing:-.05em;padding:72px}
    .share-stage .scene{position:absolute;inset:0;z-index:-2}
    .share-stage .art,.share-stage .hardware{position:absolute!important;inset:0 0 0 auto!important;width:590px!important;height:630px!important;display:grid;place-items:center;z-index:0}
    .share-stage .art .drawings{width:97%;height:auto}
    .share-stage .art .civicMark{height:100%;width:100%}
    .share-stage .art .sticker{display:none}
    .share-stage .art .compactfilm,.share-stage .art .street,.share-stage .photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .share-stage .art .coronary{width:84%;height:auto}
    .share-stage .art .gstream{width:108%;height:auto;max-width:none}
    .share-stage .chip .crt{width:84%}
    .share-stage .tump .art{width:1200px!important}
    .share-stage .tump:after,.share-stage .mri:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#10101a 2%,#161420e5 34%,transparent 82%)}
    .share-stage .mri:after{background:linear-gradient(90deg,#101216 43%,transparent 69%)}
    .share-stage .photo{left:auto;width:52%;mask-image:linear-gradient(to right,transparent 0%,black 32%)}
    .share-stage .ml-scene{width:1200px;height:630px}
    .share-stage .shelf{position:absolute;right:58px;top:115px;width:480px;transform:rotate(6deg);border:3px solid #eee9d1;border-radius:10px;overflow:hidden;box-shadow:-22px 26px #c0834b, -44px 52px #275eaf;}
    .share-stage .shelf img{object-fit:cover;width:100%;height:340px}
    .share-stage .brand{position:absolute;left:72px;top:56px;display:flex;align-items:center;gap:19px;font-size:27px;letter-spacing:-.03em;color:#fff}
    .share-stage .brand>svg{width:65px}
    .share-stage .label{position:relative;width:570px;z-index:5;padding-top:30px}
    .share-stage .name{font-weight:640;font-size:91px;line-height:.99;letter-spacing:-.065em;text-wrap:balance}
    .share-stage .desc{font-size:33px;line-height:1.28;letter-spacing:-.025em;margin-top:26px;max-width:530px;text-wrap:balance}
    .share-stage .winner{font-size:26px;line-height:1.3;letter-spacing:-.02em;color:#ffd387;margin-bottom:18px;font-weight:640}
   `,
    });
    await p.evaluate(
      ({ key, title, desc, art, visual, won }) => {
        const stage = document.createElement("div");
        stage.className = "share-stage exhibit";
        const brand = document.querySelector(".ml-logo svg").outerHTML;
        const panel = document.createElement("div");
        panel.className = art ? "scene " + visual : "scene";
        if (art) panel.innerHTML = art;
        else if (visual === "scene")
          panel.append(document.querySelector(".ml-scene").cloneNode(true));
        else if (visual === "board")
          panel.append(document.querySelector(".hardware").cloneNode(true));
        else if (visual === "shelf")
          panel.innerHTML =
            '<div class="shelf"><img src="/work/khanpanion/desk.webp" alt=""></div>';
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
        stage.querySelector(".name").textContent = title;
        stage.querySelector(".desc").textContent =
          key === "forecasting-bot"
            ? "Ranked #1 in back-to-back months in The Forecasters Challenge."
            : desc;
        stage.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        document.body.prepend(stage);
        document
          .querySelectorAll(".share-stage .art .trace")
          .forEach((n) => n.remove());
        const label = stage.querySelector(".name");
        if (key === "work") label.style.maxWidth = "410px";
        if (key === "glycoswarm-ai") label.style.whiteSpace = "nowrap";
        let size = 91;
        while (label.scrollWidth > 572 && size > 52)
          label.style.fontSize = --size + "px";
      },
      {
        key,
        title,
        desc,
        art,
        visual,
        won: sections.slice(5).some((s) => s[0] === key),
      },
    );
    await shoot(key);
  }
  await p.close();
} finally {
  await browser.close();
}
