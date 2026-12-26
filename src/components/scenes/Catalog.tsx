"use client";
import { useState, useLayoutEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { championFor } from "@/content/champions";
import { Cup, Arrow } from "@/components/ui/Signal";
import { useMotion } from "../chrome/Motion";
import { ScenePause } from "./SceneControls";
import { scenes } from "@/content/scenes";

const filters = ["All", "Apps", "Games", "AI & data"];
export default function Catalog({ art }: { art: Record<string, ReactNode> }) {
  const [active, choose] = useState("All");

  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef(new Map<Element, DOMRect>());
  const { paused } = useMotion();
  function filter(name: string) {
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
    const animations = moves.map(({ el, start, end }) => {
      const x = start ? start.left - end.left : 0,
        y = start ? start.top - end.top : 0;
      const nearby =
        start && Math.abs(y) < innerHeight && Math.abs(x) < innerWidth;
      return el.animate(
        [
          {
            transform: nearby
              ? "translate(" + x + "px," + y + "px)"
              : "translateY(9px)",
            opacity: nearby ? 1 : 0.5,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 320, easing: "cubic-bezier(.2,.78,.18,1)" },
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
          Work<span>.</span>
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
            <div className="art" aria-hidden="true">
              {art[slug]}
            </div>
            {championFor(slug) ? (
              <div className="tag win-line">
                <Cup />
                Grand Champion
              </div>
            ) : item.theme === "court" ? (
              <div className="tag win-line">
                <Cup />
                {item.subject}
              </div>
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
          </article>
        ))}
      </div>
    </>
  );
}
