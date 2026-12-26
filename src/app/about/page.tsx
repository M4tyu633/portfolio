import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/chrome/Nav";
import { about } from "@/content/about";
import { certifications, contact, emailHref } from "@/content/site";
import { Arrow } from "@/components/ui/Signal";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About",
  "My background in competitive debate, my role leading GlycoSwarm and my workshops as an NVIDIA Campus Ambassador.",
);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main" className="exhibit">
        <div className="personal">
          <div className="shell">
            <header className="profile">
              <div>
                <div className="tag">Manila, Philippines</div>
                <h1>
                  Matthew
                  <br />
                  Labrador
                  <span className="ml-point" />
                </h1>
                <p>
                  I’m a computer science student at UP Manila. I write software
                  and I’m usually the person who presents it.
                </p>
                <p>
                  I spent three years on the national debate circuit. Now I give
                  competition pitches and run hands-on workshops as an NVIDIA
                  Campus Ambassador.
                </p>
                <div className="ml-links">
                  <Link href="#leadership" className="textlink">
                    Leadership and speaking <Arrow icon="down" />
                  </Link>
                  <a href={contact.resume} className="textlink" download>
                    Résumé <Arrow icon="download" />
                  </a>
                </div>
              </div>
              <figure className="portraits" data-seq="exhibit">
                <Image
                  className="onstage"
                  src="/work/egovmed/pitch.webp"
                  alt="Matthew presenting eGovMed on stage"
                  width={559}
                  height={730}
                  preload
                  sizes="(max-width:740px) 80vw, 36vw"
                />
                <Image
                  className="trophy"
                  src="/work/khanpanion/award-trophy.webp"
                  alt="The Khanpanion team with the trophy"
                  width={1200}
                  height={1600}
                  sizes="(max-width:740px) 38vw, 18vw"
                />
                <figcaption>Pitching eGovMed, 2026</figcaption>
              </figure>
            </header>
            <section
              className="speaking leadership"
              id="leadership"
              aria-labelledby="leadership-title"
            >
              <div>
                <h2 id="leadership-title">Leading a team</h2>
                <Link className="team-demo" href="/work/glycoswarm-ai">
                  <Image
                    width={1440}
                    height={810}
                    src="/work/glycoswarm/atlas.webp"
                    alt="GlycoSwarm’s sample case and specialist results"
                    sizes="(max-width:740px) 87vw, 35vw"
                  />
                  <span className="ml-more">
                    Explore GlycoSwarm <Arrow icon="right" />
                  </span>
                </Link>
              </div>
              <div>
                <h3>Coordinating across time zones</h3>
                <p>
                  I led an international team building GlycoSwarm for the AMD
                  Developer Hackathon. We had four AI agents working on a single
                  lab report. Each needed different inputs, and all four results
                  had to fit on one screen.
                </p>
                <p>
                  I defined the inputs and outputs for each agent, built the API
                  and worked on the interface. The shared format let us work on
                  different parts of the app in parallel.
                </p>
              </div>
            </section>
            <div className="ml-life" id="education">
              <div>
                <div className="bio-id">
                  <h2>University of the Philippines Manila</h2>
                </div>
                <p>BS Computer Science, expected graduation May 2029</p>
                {about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <Link href="/awards#university-scholar" className="ml-more">
                  Academic honors <Arrow icon="right" />
                </Link>
              </div>
              <aside aria-label="Education and debate">
                {about.credentials.map((c) => (
                  <div key={c.label}>
                    <h3>{c.label}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </aside>
            </div>
            <section
              id="speaking"
              className="speaking"
              aria-labelledby="speaker-heading"
            >
              <div>
                <h2 id="speaker-heading">Talks and workshops</h2>
                <svg
                  className="speaker-wave"
                  viewBox="0 0 350 64"
                  aria-hidden="true"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  {Array.from({ length: 70 }, (_, i) => {
                    const h =
                      1 +
                      Math.pow(Math.sin(i * 0.17), 4) *
                        (4 + Math.pow(Math.sin(i * 1.22), 2) * 23);
                    return (
                      <path
                        key={i}
                        d={
                          "M" +
                          (i * 5 + 2) +
                          " " +
                          (32 - h).toFixed(1) +
                          "v" +
                          (h * 2).toFixed(1)
                        }
                        style={{ animationDelay: i * 13 + "ms" }}
                      />
                    );
                  })}
                </svg>
                <a
                  className="ml-more"
                  href={emailHref + "?subject=Speaking%20invitation"}
                >
                  Invite me to speak <Arrow />
                </a>
              </div>
              <div>
                <h3>Running AI on a personal computer</h3>
                <p>
                  My NVIDIA workshops cover what fits on a GeForce RTX GPU, how
                  to run a model locally and how to use its output in an
                  application.
                </p>
                <h3>Preparing a live demo for an outage</h3>
                <p>
                  I can use eGovMed to show how to switch one integration to
                  sample data, keep the rest of the demo running and prevent
                  test data from entering a live system.
                </p>
                <Link className="ml-more" href="/work/egovmed#s01">
                  Try the service walkthrough <Arrow icon="right" />
                </Link>
              </div>
            </section>
            <section className="ml-cert">
              <h2>Training</h2>
              <p>
                Alongside my degree, I completed AMD AI Academy and{" "}
                {certifications[0]}. My other coursework covers{" "}
                {certifications.slice(1, -1).join(", ")} and{" "}
                {certifications.at(-1)}.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
