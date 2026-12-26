import KhanLesson from "@/components/experiments/KhanLesson";
import PlaneFinder from "@/components/experiments/PlaneFinder";
import ScoreCurve from "@/components/experiments/ScoreCurve";
import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { daruma, franklin } from "@/app/fonts";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import Story, { ProjectExit } from "@/components/scenes/Story";
import ProjectHero from "@/components/work/ProjectHero";
import { Arrow } from "@/components/ui/Signal";
import { projectBySlug, projects } from "@/content/projects";
import type { DisplayId } from "@/content/types";

/* ⚠ Projects with a BESPOKE route are excluded here. A flagship world cannot be
 * laid out by the same component that lays out every other project, so it gets
 * its own static segment under `/work/<slug>/` and that segment wins over this
 * dynamic one. Listing it here as well would prerender two pages for one path.
 *
 * Everything else still uses this shell, which is the right answer for a
 * project whose case study is prose and figures rather than a world. */
const BESPOKE = new Set([
  "forecasting-bot",
  "tumbang-preso",
  "egovmed",
  "glycoswarm-ai",
  "chip-8-emulator",
]);

export function generateStaticParams() {
  return projects
    .filter((p) => !BESPOKE.has(p.slug))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return pageMetadata("/work/" + project.slug, project.title, project.oneLiner);
}

/** The page's one display family, applied at the root. Two of the six projects
 *  deliberately have none: they are instruments, drawn in the utility face. */
function displayClass(display: DisplayId) {
  if (display === "daruma") return daruma.variable;
  if (display === "franklin") return franklin.variable;
  return "";
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  return (
    <div
      data-world={project.world}
      data-display={project.display}
      className={`${displayClass(project.display)} bg-ground text-ink`}
    >
      <WorldSync world={project.world} />
      <Nav tick={{ n: project.n, title: project.title }} />

      <main id="main" className="flex-1">
        <ProjectHero project={project} />
        {slug === "khanpanion" && <KhanLesson />}
        {slug === "knee-mri-reader" && <PlaneFinder />}
        {slug === "heart-disease-prediction" && <ScoreCurve />}
        <Story project={project} notes />
        <div className="case-tools ml-wrap">
          <p>{project.built.join(" · ")}</p>
          {project.links?.demo && (
            <a href={project.links.demo}>
              Open {project.title}
              <Arrow />
            </a>
          )}
        </div>
        <ProjectExit slug={slug} />
      </main>
    </div>
  );
}
