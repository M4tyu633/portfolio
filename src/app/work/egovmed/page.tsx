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
          <span>Live and sample data</span>
          <div>
            <h2>Preparing for an outage</h2>
            <p>
              I gave each integration its own adapter. If one service goes
              offline during a demo, that step can use sample data while the
              others stay connected.
            </p>
            <p>
              In production, the app checks every service at startup. A missing
              credential or an adapter left in sample mode stops the launch.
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
                src: "/work/egovmed/medals.webp",
                alt: "Five eGov Hackathon PH medals held together in a circle.",
                caption: "Our medals from the hackathon.",
              },
              {
                src: "/work/egovmed/pitch.webp",
                alt: "Matthew presenting eGovMed on stage at eGov Hackathon PH.",
                caption: "Presenting eGovMed to the judges.",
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
            <p>Competition result</p>
            <h2>Grand Champion</h2>
            <p>
              I presented the live app at eGov Hackathon PH. All eight services
              ran during the demo. The version you can try here uses sample
              records.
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
