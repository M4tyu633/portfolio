import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Nav from "@/components/chrome/Nav";
import Catalog from "@/components/scenes/Catalog";
import { Artwork } from "@/components/scenes/Artwork";
import { scenes } from "@/content/scenes";
import { technicalIndex } from "@/content/site";
export const metadata: Metadata = pageMetadata(
  "/work",
  "Work",
  "A study app, a hospital visit app, an online street game, a CHIP-8 emulator and three AI projects. Three of the seven were Grand Champions in 2026.",
);
export default function Work() {
  return (
    <>
      <Nav />
      <main id="main" className="exhibit">
        <div className="directory">
          <div className="shell">
            <Catalog
              art={Object.fromEntries(
                Object.entries(scenes).map(([key, value]) => [
                  key,
                  <Artwork key={key} theme={value.theme} cover />,
                ]),
              )}
            />
            <section className="ml-tech" aria-labelledby="tech-heading">
              <h2 id="tech-heading">Tools I use</h2>
              <dl>
                {technicalIndex.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>{item.where}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
