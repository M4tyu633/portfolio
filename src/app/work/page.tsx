import type { Metadata } from "next";
import Nav from "@/components/chrome/Nav";
import GalleryProjects from "@/components/home/GalleryProjects";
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
      <main id="main" className="ml-archive ml-wrap">
        <h1>Projects</h1>
        <GalleryProjects all />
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
      </main>
    </>
  );
}
