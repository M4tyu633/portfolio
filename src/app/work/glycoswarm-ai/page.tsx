import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";
import Story, { ProjectExit } from "@/components/scenes/Story";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import { projectLinks } from "@/components/work/ProjectLinkRail";
import SwarmSystem from "@/components/work/SwarmSystem";
import { glycoswarm } from "@/content/projects/glycoswarm";
export const metadata: Metadata = {
  title: "GlycoSwarm AI",
  description: glycoswarm.oneLiner,
  alternates: { canonical: "/work/glycoswarm-ai" },
};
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
              The original prototype ran Gemma 4 26B on an AMD MI300X through
              Ollama. If that server was down, it tried GLM 5.2 through
              Fireworks. If both failed, the rest of the graph continued without
              that specialist.
            </p>
            <p>
              I led the demo and pitch for our international team at the AMD
              Developer Hackathon.
            </p>
          </div>
        </section>
        <section className="world-ending">
          <div>
            <p>LangGraph → FastAPI → Next.js</p>
            <h2>Try a sample case</h2>
            <p>
              Select a case, explore the inputs and switch off a specialist to
              see how the remaining results change. The demo uses fixed
              calculations on sample data.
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
