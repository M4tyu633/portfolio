import { PracticeSteps, ProjectImage } from "./SceneControls";
import Link from "next/link";
import type { Project } from "@/content/types";
import { scenes } from "@/content/scenes";
import { stories } from "@/content/stories";
import { Arrow } from "@/components/ui/Signal";
import Blocks from "@/components/ui/Blocks";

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
              </div>
              {project.slug === "khanpanion" && i === 0 ? (
                <PracticeSteps />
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
            <section className="spec" aria-label="Engineering notes">
              <h2>Engineering notes</h2>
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

export function ProjectExit({ slug }: { slug: string }) {
  const keys = Object.keys(scenes);
  const next = keys[(keys.indexOf(slug) + 1) % keys.length];
  return (
    <nav className="exhibit" aria-label="More projects">
      <div className={`world ${scenes[slug].theme}`}>
        <div className="shell exits">
          <Link href="/work">← All projects</Link>
          <Link href={`/work/${next}`} prefetch={false}>
            Next <strong>{scenes[next].name}</strong> <Arrow icon="right" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
