import projectRoles from "@/content/project-roles.json";
import Image from "next/image";
import Link from "next/link";
import { championFor } from "@/content/champions";
import { Arrow } from "@/components/ui/Signal";
import { Artwork } from "@/components/scenes/Artwork";
import PixelScene from "@/components/scenes/pixel/PixelScene";
import { ScenePause, MatchClip } from "@/components/scenes/SceneControls";
import { scenes } from "@/content/scenes";
import type { Project } from "@/content/types";

function ProjectName({ name, theme }: { name: string; theme: string }) {
  if (theme === "tump")
    return (
      <>
        <span className="sr-only">{name}</span>
        <Image
          className="tlogo"
          src="/work/tumbang/wordmark.webp"
          width={900}
          height={300}
          alt=""
          sizes="(max-width: 740px) 67vw, 35vw"
        />
      </>
    );
  if (theme === "mri")
    return (
      <>
        Knee MRI <br />
        Reader
      </>
    );
  if (theme === "gov")
    return (
      <>
        eGov<span>Med</span>
      </>
    );
  if (theme === "gly")
    return (
      <>
        GlycoSwarm <i>AI</i>
      </>
    );
  return name;
}
export default function ProjectHero({ project }: { project: Project }) {
  const data = scenes[project.slug];
  const champion = championFor(project.slug);
  return (
    <header className="exhibit">
      <div className={`scene ${data.theme} ${champion ? "" : "illustrated"}`}>
        {data.theme === "tump" && <Artwork theme="tump" />}
        <div className="shell frame">
          <div className="brief">
            {champion ? (
              <Link
                className="tag champion"
                href={"/achievements/" + champion.event}
                prefetch={false}
              >
                <strong className="win-line">Grand Champion</strong>
                <span>{champion.title} 2026</span>
              </Link>
            ) : data.theme !== "cardio" ? (
              <div className="tag">{data.tag ?? data.subject}</div>
            ) : null}
            <h1>
              <ProjectName name={data.name} theme={data.theme} />
            </h1>
            <p>{data.intro}</p>
            <div className="calls">
              {data.theme === "tump" ? (
                <MatchClip />
              ) : (
                <a className="launch" href={project.links?.demo}>
                  {data.action}
                  <Arrow />
                </a>
              )}
              <a className="inside" href={data.introLink}>
                {data.example} <Arrow icon="down" />
              </a>
            </div>
          </div>
          {champion ? (
            data.theme !== "tump" && (
              <div className="art">
                <Artwork theme={data.theme} />
              </div>
            )
          ) : (
            <div className="project-drawing">
              <PixelScene kind={data.theme} />
            </div>
          )}
        </div>
        <div className="station shell">
          <div className="facts">
            <span className="project-role">{projectRoles[project.slug]}</span>
            {data.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          <ScenePause />
        </div>
      </div>
    </header>
  );
}
