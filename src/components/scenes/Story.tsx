import Image from "next/image";
import { glycoCase } from "@/content/glycoDemo";
import { PracticeSteps, ProjectImage } from "./SceneControls";
export { default as ProjectExit } from "./ProjectLine";
import type { Project } from "@/content/types";
import { scenes } from "@/content/scenes";
import { stories } from "@/content/stories";
import { Arrow } from "@/components/ui/Signal";
import Blocks from "@/components/ui/Blocks";
import Link from "next/link";
const topics: Record<string, string> = {
  khanpanion: "Practice and progress",
  "knee-mri-reader": "Training and evaluation",
  "heart-disease-prediction": "Model details",
  "chip-8-emulator": "Inside the emulator",
};

export default function Story({
  project,
  notes = false,
}: {
  project: Project;
  notes?: boolean;
}) {
  const scene = scenes[project.slug];
  const highlights = stories[project.slug];
  return (
    <div className="exhibit">
      <div className={`world ${scene.theme}`}>
        <div className="narrative shell">
          {highlights.map((part, i) => (
            <section
              className={i % 2 ? "feature reverse" : "feature"}
              key={part.title}
              data-seq="exhibit"
              id={notes ? `s0${i + 1}` : undefined}
            >
              <div className="article">
                <h2>{part.title}</h2>
                <p>{part.body}</p>
                {project.slug === "glycoswarm-ai" && (
                  <a className="story-link" href={glycoCase}>
                    Explore Sample 02 <Arrow />
                  </a>
                )}
                {project.slug === "khanpanion" &&
                  part.image.endsWith("/award-stage.webp") && (
                    <Link
                      href="/achievements/khan-academy-education-impact"
                      className="story-link"
                    >
                      Competition results <Arrow icon="right" />
                    </Link>
                  )}
              </div>
              {project.slug === "khanpanion" && i === 0 ? (
                <PracticeSteps />
              ) : project.slug === "glycoswarm-ai" ? (
                <figure className="piece">
                  <a
                    className="open-case"
                    href={glycoCase}
                    aria-label="Open the cardiovascular results for Sample 02"
                  >
                    <picture>
                      <source
                        media="(max-width: 640px)"
                        srcSet="/work/glycoswarm/case-map.webp"
                        width="712"
                        height="958"
                      />
                      <Image
                        unoptimized
                        src={part.image}
                        width={part.width}
                        height={part.height}
                        alt={part.alt}
                      />
                    </picture>
                  </a>
                </figure>
              ) : (
                <ProjectImage
                  src={part.image}
                  alt={part.alt}
                  width={part.width}
                  height={part.height}
                />
              )}
            </section>
          ))}
          {notes && (
            <section className="spec" aria-label={topics[project.slug]}>
              <h2>{topics[project.slug]}</h2>
              <div>
                {project.sections.map((s, i) => {
                  const clean = s.blocks.filter(
                    (b) =>
                      b.kind !== "image" &&
                      !(b.kind === "figure" && b.id === "c8-machine"),
                  );
                  return (
                    <details
                      key={s.n}
                      id={i >= highlights.length ? `s${s.n}` : undefined}
                    >
                      <summary>
                        {s.heading}
                        <Arrow icon="plus" />
                      </summary>
                      <div className="note-body">
                        <Blocks blocks={clean} />
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
