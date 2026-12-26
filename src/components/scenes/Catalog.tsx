"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { championFor } from "@/content/champions";
import { Cup, Arrow } from "@/components/ui/Signal";
import { ScenePause } from "./SceneControls";
import { scenes } from "@/content/scenes";

const filters = ["All", "Apps", "Games", "AI & data"];
export default function Catalog({ art }: { art: Record<string, ReactNode> }) {
  const [active, choose] = useState("All");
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
                onClick={() => choose(name)}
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
      <div className={active === "All" ? "catalog" : "catalog filtered"}>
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
