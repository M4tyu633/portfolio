"use client";
import { useState } from "react";
import { championFor } from "@/content/champions";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
import { projectNotes } from "@/content/portfolio";

function Poster({ slug, image }: { slug: string; image?: string }) {
  const sizes = "(max-width: 740px) 88vw, (max-width: 1500px) 29vw, 455px";
  if (image)
    return (
      <div className="ml-poster ml-screen">
        <Image src={image} alt="" fill sizes={sizes} />
      </div>
    );
  if (slug === "egovmed")
    return (
      <div className="ml-poster ml-gov">
        {["home", "booking"].map((frame) => (
          <Image
            key={frame}
            src={`/work/egovmed/screen-${frame}.webp`}
            width={390}
            height={824}
            alt=""
            sizes="(max-width: 740px) 32vw, 15vw"
          />
        ))}
      </div>
    );
  return (
    <div className="ml-poster ml-tump">
      <Image src="/work/tumbang/backdrop.webp" fill sizes={sizes} alt="" />
      <Image
        src="/work/tumbang/wordmark.webp"
        width={900}
        height={300}
        sizes="(max-width: 740px) 50vw, 17vw"
        alt=""
      />
    </div>
  );
}

export default function GalleryProjects({ count }: { count: number }) {
  const [view, setView] = useState<"build" | "stage" | null>(null);
  const stage = view === "stage";
  return (
    <>
      <div className="ml-sectionhead gallery-heading">
        <h2 id="work-title">Selected work</h2>
        <div className="ml-view" role="group" aria-label="Selected work view">
          {(["build", "stage"] as const).map((key, i) => (
            <button
              key={key}
              type="button"
              aria-pressed={stage === (i === 1)}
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
        data-switched={view ? "" : undefined}
      >
        {projectNotes.slice(0, 3).map((project) => (
          <article className="ml-project" key={project.slug}>
            {stage && project.presentation ? (
              <div className="ml-poster ml-story-photo">
                <Image
                  src={project.presentation.image}
                  alt={project.presentation.alt}
                  fill
                  sizes="(max-width: 740px) 88vw, 30vw"
                />
              </div>
            ) : (
              <Poster slug={project.slug} image={project.image} />
            )}
            <div className="ml-caption">
              <h3>
                <Link prefetch={false} href={`/work/${project.slug}`}>
                  {project.name} <Arrow />
                </Link>
              </h3>
              <p key={String(stage)}>
                {stage && project.presentation
                  ? project.presentation.text
                  : project.description}
              </p>

              {project.credit && (
                <div className="ml-prize">
                  <span>
                    <strong>Grand Champion</strong>
                    {project.credit}
                  </span>
                </div>
              )}
              {project.example && (
                <Link
                  className="ml-example"
                  prefetch={false}
                  href={
                    stage
                      ? "/achievements/" + championFor(project.slug)!.event
                      : "/work/" + project.slug + "#" + project.example.anchor
                  }
                >
                  {stage ? "Read the competition story" : project.example.label}
                  <Arrow icon="right" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
