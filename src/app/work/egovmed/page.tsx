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
              Government sandboxes weren’t always available during the
              hackathon. I gave each of the eight services its own adapter with
              a live mode and a sample mode, so one outage wouldn’t stop the
              whole visit. The demo on this site runs on sample data.
            </p>
            <p>
              That switch needed a safeguard. In its production configuration,
              the app refuses to start if a service is missing credentials or
              still set to sample data.
            </p>
          </div>
        </section>

        <section className="egov-boundaries" aria-labelledby="boundaries">
          <div className="egov-boundaries-head">
            <h2 id="boundaries">When things go wrong</h2>
            <p>
              I decided in advance what each step should do when a service fails
              or a request can’t be trusted.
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
            label="eGov Hackathon PH 2026 photos"
            photos={[
              {
                src: "/work/egovmed/medals.webp",
                alt: "Five eGov Hackathon PH medals held together in a circle.",
                caption: "Our medals from the hackathon.",
              },
              {
                src: "/work/egovmed/pitch.webp",
                alt: "Matthew presenting eGovMed on stage at eGov Hackathon PH.",
                caption: "Presenting the patient journey to the judges.",
              },
              {
                src: "/work/egovmed/team.webp",
                alt: "The eGovMed team in a group photo at eGov Hackathon PH.",
                caption: "Our team at the venue.",
              },
            ]}
          />
        </section>
        <section className="world-ending">
          <div>
            <p>eGov Hackathon PH 2026</p>
            <h2>Grand Champion</h2>
            <p>
              I gave the live demo from my phone and followed one patient from
              sign-in to payment. Our team proposed Philippine General Hospital
              as a pilot site.
            </p>
          </div>
          <nav aria-label="Continue from eGovMed">
            <Link href="/achievements/egov-hackathon">
              Read the award story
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
