"use client";
import { useState } from "react";
import { championFor } from "@/content/champions";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Cup } from "@/components/ui/Signal";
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

export default function GalleryProjects({ all = false }: { all?: boolean }) {
  const [stage, setStage] = useState(false);
  return (
    <>
      {!all && (
        <div
          className="ml-view"
          role="group"
          aria-label="My work on the winning projects"
        >
          {["What I built", "How I pitched it"].map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={stage === (i === 1)}
              aria-controls="selected-projects"
              onClick={() => setStage(i === 1)}
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d={
                    i === 0
                      ? "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"
                      : "M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6"
                  }
                />
              </svg>
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        className="ml-projects"
        id="selected-projects"
        data-view={stage ? "stage" : "build"}
      >
        {projectNotes.slice(0, all ? projectNotes.length : 3).map((project) => (
          <article
            className={project.credit ? "ml-project" : "ml-project ml-extra"}
            key={project.slug}
          >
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
              {all && <span className="ml-stack">{project.stack}</span>}
              {project.credit && (
                <div className="ml-prize">
                  <Cup />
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
