import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";
import Link from "next/link";

import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import { ProjectExit } from "@/components/scenes/Story";
import PhotoStrip from "@/components/media/PhotoStrip";
import PatientSystem from "@/components/work/PatientSystem";
import { projectLinks } from "@/components/work/ProjectLinkRail";
import { egovmed } from "@/content/projects/egovmed";
import { patientStages } from "@/content/worlds";
export const metadata: Metadata = {
  title: "eGovMed",
  description: egovmed.oneLiner,
  alternates: { canonical: "/work/egovmed" },
};
export default function EgovPage() {
  return (
    <div
      data-world="egov"
      data-display="plex"
      className="egov-page bg-ground text-ink"
    >
      <WorldSync world="egov" />
      <Nav tick={{ n: "02", title: "eGovMed" }} />
      <main id="main">
        <ProjectHero project={egovmed} />
        <PatientSystem />
        <section className="egov-principle" id="s02">
          <span>Eight service integrations</span>
          <div>
            <h2>Two ways to run a visit</h2>
            <p>
              The demo runs the patient journey with sample data. I built
              adapters that let each service switch to its live API
              independently. The production configuration blocks startup if a
              credential is missing or a sample adapter is still enabled.
            </p>
            <p>
              Clinical records stay off the blockchain. The system stores a
              fingerprint of the record there so a hospital can check whether it
              has changed.
            </p>
          </div>
        </section>

        <section className="egov-boundaries" aria-labelledby="boundaries">
          <div className="egov-boundaries-head">
            <h2 id="boundaries">When a service goes down</h2>
            <p>
              Each step has a fallback. Here’s what a patient can still do
              during an outage.
            </p>
          </div>
          <ol data-seq="rows">
            {patientStages.map((s) => (
              <li key={s.name}>
                <span className="u-meta eb-stage">{s.name}</span>
                <span className="eb-fail">{s.failure}</span>
                <span className="eb-out">{s.outcome}</span>
                <code>{s.path}</code>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="egov-room" className="egov-photos">
          <h2 id="egov-room" className="u-meta">
            eGov Hackathon PH 2026
          </h2>
          <PhotoStrip
            label="eGovPH Hackathon 2026"
            photos={[
              {
                src: "/work/egovmed/medals.webp",
                alt: "Ten eGovPH Hackathon 2026 medals held up in a circle by the finalists.",
                caption: "Ten teams. Ten medals.",
              },
              {
                src: "/work/egovmed/pitch.webp",
                alt: "Matthew presenting eGovMed on stage at the eGovPH Hackathon.",
                caption: "Presenting the patient journey to the judges.",
              },
              {
                src: "/work/egovmed/team.webp",
                alt: "The eGovMed team and other finalists at the eGovPH Hackathon venue.",
                caption: "Our team with the other finalists.",
              },
            ]}
          />
        </section>
        <section className="world-ending">
          <div>
            <p>eGov Hackathon PH 2026</p>
            <h2>Grand Champion</h2>
            <p>
              I walked the judges through a visit on my phone. Our team proposed
              Philippine General Hospital as a pilot site.
            </p>
          </div>
          <nav aria-label="Continue from eGovMed">
            <Link href="/achievements/egov-hackathon">
              What happened at the event
            </Link>
            {projectLinks(egovmed).map((l) => (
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
        <ProjectExit slug={egovmed.slug} />
      </main>
    </div>
  );
}
