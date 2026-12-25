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
          <h2>What happens if a model goes offline?</h2>
          <div>
            <p>
              The hackathon version ran Gemma 4 26B on an AMD MI300X through
              Ollama. If that server didn’t respond, the call went to GLM 5.2 on
              Fireworks. If both failed, that specialist returned no result and
              the others kept going.
            </p>
            <p>
              The team worked across several time zones, and I also contributed
              to the presentation.
            </p>
          </div>
        </section>
        <section className="world-ending">
          <div>
            <p>LangGraph · FastAPI · Next.js</p>
            <h2>Try a sample case</h2>
            <p>
              Choose a case, look through its inputs and turn off a specialist
              to see what changes. The hackathon servers are offline, so this
              version runs fixed calculations on sample data. Its scores aren’t
              disease probabilities.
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
