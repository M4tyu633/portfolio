"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectNote } from "@/content/portfolio";
import { Arrow } from "@/components/ui/Signal";
import { usePageChoice } from "../chrome/usePageChoice";
import { useMotion } from "../chrome/Motion";
import { ScenePreview } from "../scenes/pixel/SceneDrawing";

const views = ["build", "stage"] as const;

export default function GalleryProjects({
  count,
  items,
  children,
}: {
  count: number;
  items: ProjectNote[];
  children: ReactNode;
}) {
  const [view, setView] = usePageChoice("galleryView", views);
  const { paused } = useMotion();
  const stage = view === "stage";
  return (
    <>
      <div className="ml-sectionhead gallery-heading">
        <h2 id="work-title">Selected work</h2>
        <div className="ml-view" role="group" aria-label="Selected work view">
          {views.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={(view ?? "build") === key}
              aria-controls="selected-projects"
              onClick={() => {
                if ((view ?? "build") !== key) setView(key);
              }}
            >
              {key === "build" ? "Projects" : "On stage"}
            </button>
          ))}
        </div>
        <Link className="ml-more" href="/work">
          All {count} projects <Arrow />
        </Link>
      </div>
      <div
        className="ml-projects"
        id="selected-projects"
        data-view={view ?? "build"}
        data-switched={view && !paused ? "" : undefined}
      >
        {items.map(
          ({
            href,
            name,
            theme,
            description,
            presentation,
            credit,
            example,
            exercise,
            award,
          }) => (
            <article className="ml-project" key={href}>
              <div className="ml-poster">
                <ScenePreview kind={theme} />
                {stage && (
                  <div className="ml-story-photo">
                    <Image
                      src={presentation.image}
                      alt={presentation.alt}
                      fill
                      sizes="(max-width:640px) 88vw, (max-width:1050px) 44vw, (max-width:1560px) 29vw, 460px"
                      onLoad={(event) => {
                        event.currentTarget.dataset.ready = "";
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="ml-caption">
                <h3>
                  <Link prefetch={false} href={href}>
                    {name} <Arrow />
                  </Link>
                </h3>
                <p key={String(stage)}>
                  {stage ? presentation.text : description}
                </p>
                <div className="ml-prize">
                  <span>
                    <strong>Grand Champion</strong>
                    {credit}
                  </span>
                </div>
                <Link
                  className="ml-example"
                  prefetch={false}
                  href={stage ? award : exercise}
                  aria-label={stage ? "View award for " + name : undefined}
                >
                  {stage ? "View award" : example}
                  <Arrow icon="right" />
                </Link>
              </div>
            </article>
          ),
        )}
        {children}
      </div>
    </>
  );
}
