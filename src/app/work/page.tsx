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
  "Eight projects with working examples, from a multiplayer collision test to a browser debugger and a machine learning model you can inspect.",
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
              <h2 id="tech-heading">Where I use each tool</h2>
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
