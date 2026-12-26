import BookingDemo from "@/components/experiments/BookingDemo";
import { pageMetadata } from "@/content/metadata";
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
export const metadata: Metadata = pageMetadata(
  "/work/egovmed",
  "eGovMed",
  egovmed.oneLiner,
);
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
        <BookingDemo />
        <PatientSystem />
        <section className="egov-principle" id="s02">
          <h2>Live services and sample data</h2>
          <div>
            <p>
              I wrote a separate adapter for each service. If one goes offline
              during a demo, I can switch that step to sample data and keep the
              others live.
            </p>
            <p>
              In live mode, the app checks every adapter at startup. It won’t
              start with a missing credential or a service still set to sample
              data.
            </p>
          </div>
        </section>

        <section aria-labelledby="egov-room" className="egov-photos">
          <h2 id="egov-room" className="u-meta">
            eGov Hackathon PH 2026
          </h2>
          <PhotoStrip
            label="eGov Hackathon PH 2026 photos"
            photos={[
              {
                src: "/work/egovmed/pitch.webp",
                alt: "Matthew presenting eGovMed on stage at eGov Hackathon PH.",
                caption: "Presenting eGovMed to the judges.",
              },
              {
                src: "/work/egovmed/medals.webp",
                alt: "Five eGov Hackathon PH medals held together in a circle.",
                caption: "Our medals from the hackathon.",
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
            <h2>Grand Champion</h2>
            <p>
              I demonstrated all eight government services live to the judges.
              The public demo uses sample records.
            </p>
          </div>
          <nav aria-label="Continue from eGovMed">
            <Link href="/achievements/egov-hackathon">Hackathon results</Link>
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
