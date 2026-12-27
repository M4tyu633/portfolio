import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import { Arrow } from "@/components/ui/Signal";
import Link from "next/link";
import Nav from "@/components/chrome/Nav";
import Catalog from "@/components/scenes/Catalog";
import { scenes } from "@/content/scenes";
import { demoFor } from "@/content/portfolio";
import { Artwork } from "@/components/scenes/Artwork";
import { ScenePreview } from "@/components/scenes/pixel/SceneDrawing";
import { technicalIndex } from "@/content/site";
const toolGroups = [
  [
    "Web development",
    "M3 4h18v16H3zM3 9h18M6 6.5h.5m2 0H9M6 12h4v5H6zM13 12h5m-5 4h3",
  ],
  [
    "Backend and deployment",
    "M3 4h18v6H3zM3 14h18v6H3zM6 7h.5M6 17h.5M11 7h6m-6 10h6",
  ],
  [
    "Games and emulation",
    "M6 5h12l4 12-3 2-5-4h-4l-5 4-3-2zM6 10h4m-2-2v4m7-1h.5M17 9h.5",
  ],
  ["AI and data", "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"],
] as const;
export const metadata: Metadata = pageMetadata(
  "/work",
  "Work",
  "Eight software projects with playable demos, interactive examples and notes on how I built them.",
);
export default function Work() {
  return (
    <>
      <Nav />
      <main id="main" className="exhibit">
        <div className="directory">
          <div className="shell">
            <Catalog
              entries={Object.entries(scenes).map(([slug, { theme }]) => ({
                slug,
                demo: demoFor(slug),
                art: ["khan", "gov", "tump", "court"].includes(theme) ? (
                  <div className="art" aria-hidden="true">
                    <Artwork theme={theme} cover />
                  </div>
                ) : (
                  <ScenePreview kind={theme} />
                ),
              }))}
            />
            <section className="ml-tech" aria-labelledby="tech-heading">
              <h2 id="tech-heading">Where I use each tool</h2>
              <div className="tool-index">
                {toolGroups.map(([category, path]) => (
                  <div key={category} className="tool-group">
                    <h3>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      >
                        <path d={path} />
                      </svg>
                      {category}
                    </h3>
                    <dl>
                      {technicalIndex
                        .filter((item) => item.category === category)
                        .map((item) => {
                          const href =
                            item.slugs.length === 1
                              ? "/work/" + item.slugs[0]
                              : item.experienceId
                                ? "/experience#" + item.experienceId
                                : null;
                          return (
                            <div key={item.name}>
                              <dt>
                                {href ? (
                                  <Link href={href} prefetch={false}>
                                    {item.name}
                                    <Arrow />
                                  </Link>
                                ) : (
                                  item.name
                                )}
                              </dt>
                              <dd>{item.where}</dd>
                            </div>
                          );
                        })}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
