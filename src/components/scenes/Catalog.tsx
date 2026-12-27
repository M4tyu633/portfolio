"use client";
import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { championFor } from "@/content/champions";
import { Arrow } from "@/components/ui/Signal";
import { usePageChoice } from "../chrome/usePageChoice";
import { useMotion } from "../chrome/Motion";
import { ScenePause } from "./SceneControls";
import { ScenePreview } from "./pixel/SceneDrawing";
import { scenes } from "@/content/scenes";

const filters = ["All", "Apps", "Games", "AI & data"] as const;
export default function Catalog() {
  const [choice, choose] = usePageChoice("projectFilter", filters);
  const active = choice ?? filters[0];

  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef(new Map<Element, DOMRect>());
  const { paused } = useMotion();
  function filter(name: (typeof filters)[number]) {
    if (active === name) return;
    if (!paused)
      grid.current
        ?.querySelectorAll("article:not([hidden])")
        .forEach((el) => previous.current.set(el, el.getBoundingClientRect()));
    choose(name);
  }
  useLayoutEffect(() => {
    const starts = previous.current;
    if (!starts.size) return;
    const visible =
      grid.current?.querySelectorAll("article:not([hidden])") ?? [];
    const moves = Array.from(visible).map((el) => ({
      el,
      start: starts.get(el),
      end: el.getBoundingClientRect(),
    }));
    starts.clear();
    const animations = moves
      .filter(({ end }) => end.top < innerHeight && end.bottom > 0)
      .map(({ el, start, end }, index) => {
        const x = start ? start.left - end.left : 0,
          y = start ? start.top - end.top : 0;
        const nearby =
          start &&
          start.top < innerHeight &&
          start.bottom > 0 &&
          Math.abs(y) < innerHeight * 0.78;
        const distance = nearby ? Math.hypot(x, y) : 0;
        return el.animate(
          [
            {
              transform: nearby
                ? "translate(" + x + "px," + y + "px)"
                : "translateY(7px)",
              opacity: nearby ? 1 : 0.2,
            },
            { transform: "none", opacity: 1 },
          ],
          {
            duration: nearby ? Math.min(430, 205 + distance * 0.3) : 245,
            easing: "cubic-bezier(.21,.75,.24,1)",
            delay: nearby ? 0 : Math.min(75, index * 25),
            fill: "backwards",
          },
        );
      });
    return () => animations.forEach((a) => a.cancel());
  }, [active]);
  const projects = Object.entries(scenes);
  const visible = projects.filter(
    ([, item]) => active === "All" || item.filter === active,
  );
  return (
    <>
      <div className="dirhead">
        <h1>
          Work
          <span className="ml-point" aria-hidden="true" />
        </h1>
        <div className="browse">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={active === name}
                onClick={() => filter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <ScenePause />
        </div>
      </div>
      <span role="status" className="sr-only">
        {visible.length} projects
      </span>
      <div
        ref={grid}
        className={active === "All" ? "catalog" : "catalog filtered"}
      >
        {projects.map(([slug, item]) => (
          <article
            key={slug}
            hidden={active !== "All" && active !== item.filter}
            className={`cover ${item.theme}`}
          >
            <ScenePreview kind={item.theme} />
            <div className="cover-copy">
              {championFor(slug) ? (
                <div className="tag win-line">Grand Champion</div>
              ) : item.theme === "court" ? (
                <div className="tag win-line">{item.subject}</div>
              ) : (
                <div className="tag">{item.subject}</div>
              )}
              <h2>
                <Link href={"/work/" + slug} prefetch={false}>
                  {item.name}
                  <Arrow />
                </Link>
              </h2>
              <p className="cover-purpose">{item.preview}</p>
              <Link
                className="cover-demo"
                href={"/work/" + slug + item.introLink}
                prefetch={false}
              >
                {item.example}
                <Arrow icon="right" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
