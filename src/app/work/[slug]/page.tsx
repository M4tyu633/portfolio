import KhanLesson from "@/components/experiments/KhanLesson";
import PlaneFinder from "@/components/experiments/PlaneFinder";
import ScoreCurve from "@/components/experiments/ScoreCurve";
import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { daruma, franklin } from "@/app/fonts";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import Story, { ProjectExit } from "@/components/scenes/Story";
import ProjectHero from "@/components/work/ProjectHero";
import { achievementBySlug } from "@/content/achievements";
import { projectBySlug, projects } from "@/content/projects";
import type { DisplayId, Project } from "@/content/types";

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

  const related = project.related?.map(achievementBySlug).filter(Boolean) ?? [];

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
        <div className="ml-wrap">
          <Colophon project={project} related={related} />
        </div>
        <ProjectExit slug={slug} />
      </main>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * The colophon. Technologies live HERE, once, as metadata at the end, rather
 * than as seventeen capsules wrapped around the project at the top.
 * ------------------------------------------------------------------------ */
function Colophon({
  project,
  related,
}: {
  project: Project;
  related: (ReturnType<typeof achievementBySlug> | undefined)[];
}) {
  const links = Object.entries(project.links ?? {}).filter(([, v]) => v);

  return (
    <section
      aria-labelledby="colophon"
      className="border-rule grid gap-x-14 gap-y-8 border-t py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,1fr)]"
    >
      <h2 id="colophon" className="u-meta text-ink-3">
        Project details
      </h2>

      <div>
        <div className="u-meta text-ink-3">Built with</div>
        <p className="mt-2 font-mono text-[0.875rem] leading-relaxed">
          {project.built.join(" · ")}
        </p>
      </div>

      <div className="space-y-5">
        {links.length ? (
          <div>
            <div className="u-meta text-ink-3">Open project</div>
            <ul className="mt-2 space-y-1.5">
              {links.map(([key, href]) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-ink hover:bg-ink hover:text-ground border-b pb-0.5 text-[0.9375rem] transition-colors"
                  >
                    {project.linkLabels?.[key as keyof typeof project.links] ??
                      LINK_LABELS[key] ??
                      key}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {related.length ? (
          <div>
            <div className="u-meta text-ink-3">Related</div>
            <ul className="mt-2 space-y-1.5">
              {related.map((a) =>
                a ? (
                  <li key={a.slug}>
                    <Link
                      href={
                        a.tier === "A"
                          ? `/achievements/${a.slug}`
                          : `/awards#${a.slug}`
                      }
                      className="border-ink hover:bg-ink hover:text-ground border-b pb-0.5 text-[0.9375rem] transition-colors"
                    >
                      {a.title}: {a.result}
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const LINK_LABELS: Record<string, string> = {
  demo: "Live demo",
  download: "Download the build",
  trailer: "Trailer",
  gameplay: "Gameplay footage",
};
