import type { Metadata } from "next";
import Nav from "@/components/chrome/Nav";
import Catalog from "@/components/scenes/Catalog";
import { Artwork } from "@/components/scenes/Artwork";
import { scenes } from "@/content/scenes";
import { technicalIndex } from "@/content/site";
export const metadata: Metadata = {
  title: "Work",
  description:
    "Software projects in education, civic technology, multiplayer games, systems programming and applied AI.",
};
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
