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
  "I lead development teams, present software to competition judges and run AI workshops as an NVIDIA Campus Ambassador.",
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
                  I study computer science at UP Manila. I led the Khanpanion
                  team, served as lead developer on Tumbang Preso and integrated
                  eight government services into eGovMed. I presented all three
                  to the judges.
                </p>
                <p>
                  I spent three years in competitive debate before my first
                  hackathon. When I present a project now, I still look forward
                  to the first question I didn’t prepare for.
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
                <Link className="ml-more" href="/work/glycoswarm-ai">
                  Explore GlycoSwarm <Arrow icon="right" />
                </Link>
              </div>
              <div>
                <h3>Coordinating across time zones</h3>
                <p>
                  At the AMD Developer Hackathon, I led an international team
                  building GlycoSwarm. Four parts of the app had to read the
                  same report and send results back to one screen. Waiting for
                  everyone to be online would have slowed the work down.
                </p>
                <p>
                  I defined what each part would receive and return so we could
                  work in parallel. I also built the backend and interface, put
                  the demo together and delivered the pitch.
                </p>
              </div>
            </section>
            <div className="ml-life">
              <div>
                <div className="bio-id">
                  <h2>University of the Philippines Manila</h2>
                </div>
                <p>BS Computer Science, expected graduation May 2029</p>
                {about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <Link href="/experience#pcx" className="ml-more">
                  Try the reporting example <Arrow icon="right" />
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
                  As an NVIDIA Campus Ambassador, I show beginners how to run a
                  model on their own hardware. With developers, I walk through
                  how I choose a model for the available GPU and use it in an
                  application.
                </p>
                <h3>Giving a live demo when a service might fail</h3>
                <p>
                  At eGov Hackathon PH, I walked the judges through a hospital
                  visit on my phone. All eight services worked live. I can show
                  how I prepared for an outage and kept the sample data
                  separate.
                </p>
                <Link className="ml-more" href="/work/egovmed#s01">
                  Try the patient walkthrough <Arrow icon="right" />
                </Link>
              </div>
            </section>
            <section className="ml-cert">
              <h2>Training</h2>
              <p>I completed the full AMD AI Academy program.</p>
              <p>
                My other training includes{" "}
                {certifications.slice(0, -1).join(", ")} and{" "}
                {certifications.at(-1)}.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
