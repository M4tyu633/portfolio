import Link from "next/link";
import { scenes } from "@/content/scenes";
import { Arrow } from "@/components/ui/Signal";

// Small marks for the projects, drawn on the same 24-unit grid.
const marks: Record<string, string> = {
  khan: "M5 21V3h10l4 4v14l-7-4z M14 3v5h5 M9 10h.1M15 10h.1 M9 13q3 3 6 0",
  gov: "M5 2h14v20H5z M12 6v8m-4-4h8 M11 18h2",
  tump: "M7 5c0-3 10-3 10 0s-10 3-10 0v14c0 3 10 3 10 0V5 M7 10q5 2 10 0M7 16q5 2 10 0M3 9l-1-2M21 14l1 2",
  court:
    "M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M5 5l14 14M5 19 19 5M2 10Q10 10 10 2M14 22Q14 14 22 14",
  chip: "M2 4h20v14H2zM6 8h3m3 0h2m3 0h1M6 11h2m3 0h2m1 4h3M8 21h8",
  gly: "M4 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4 M20 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M6 12h12M6 11l5-6h2l5 6M6 13l5 6h2l5-6",
  mri: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5",
  cardio: "M12 21 4 13C-3 4 6 0 12 6c6-6 15-2 8 7z M3 12h5l2-3 3 6 2-3h6",
};

function Stops({ slug }: { slug: string }) {
  return (
    <ol className="stop-list">
      {Object.entries(scenes).map(([key, scene]) => {
        const here = key === slug;
        return (
          <li key={key}>
            <Link
              href={here ? "#top" : "/work/" + key}
              prefetch={false}
              aria-current={here ? "page" : undefined}
              aria-label={here ? scene.name + ", back to top" : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={marks[scene.theme]} />
              </svg>
              <span>{scene.name}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export default function ProjectLine({ slug }: { slug: string }) {
  const keys = Object.keys(scenes);
  const next = keys[(keys.indexOf(slug) + 1) % keys.length];
  return (
    <nav className="exhibit" aria-label="More projects">
      <div className={"world " + scenes[slug].theme}>
        <div className="shell project-line">
          <div className="exits">
            <Link href="/work" prefetch={false}>
              ← All projects
            </Link>
            <Link href={"/work/" + next} prefetch={false}>
              Next <strong>{scenes[next].name}</strong> <Arrow icon="right" />
            </Link>
          </div>
          <div className="wide-stops">
            <Stops slug={slug} />
          </div>
          <details className="mobile-stops">
            <summary>Jump to a project</summary>
            <Stops slug={slug} />
          </details>
        </div>
      </div>
    </nav>
  );
}
