import { pageMetadata } from "@/content/metadata";
import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";
import Story, { ProjectExit } from "@/components/scenes/Story";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import { projectLinks } from "@/components/work/ProjectLinkRail";
import SwarmSystem from "@/components/work/SwarmSystem";
import { glycoswarm } from "@/content/projects/glycoswarm";
export const metadata: Metadata = pageMetadata(
  "/work/glycoswarm-ai",
  "GlycoSwarm AI",
  glycoswarm.oneLiner,
);
export default function GlycoPage() {
  return (
    <div
      data-world="glyco"
      data-display="plex"
      className="glyco-page bg-ground text-ink"
    >
      <WorldSync world="glyco" />
      <Nav tick={{ n: "03", title: "GlycoSwarm AI" }} />
      <main id="main">
        <SwarmSystem>
          <ProjectHero project={glycoswarm} />
        </SwarmSystem>
        <Story project={glycoswarm} />
        <section className="glyco-serving">
          <h2>Why a missing score stays blank</h2>
          <div>
            <p>
              At the hackathon, Gemma 4 26B ran through Ollama on an AMD MI300X.
              If a request failed, only that agent tried GLM 5.2 on Fireworks.
            </p>
            <p>
              A zero would count toward the summary. I left a missing result
              blank so a service failure couldn’t lower the score.
            </p>
          </div>
        </section>
        <section className="world-ending">
          <div>
            <h2>Sample reports</h2>
            <p>
              Choose a sample case to inspect the measurements. The demo uses
              fixed calculations, and the scores aren’t disease probabilities.
            </p>
          </div>
          <nav aria-label="Continue from GlycoSwarm">
            {projectLinks(glycoswarm).map((l) => (
              <a
                key={l.key}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </nav>
        </section>
        <ProjectExit slug={glycoswarm.slug} />
      </main>
    </div>
  );
}
