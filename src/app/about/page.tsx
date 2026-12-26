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
  "The teams I led at four competitions, my years in competitive debate and the workshops I teach as an NVIDIA Campus Ambassador.",
);

const leadership = [
  {
    slug: "khanpanion",
    name: "Khanpanion",
    event: "Khan Academy Education Impact Challenge",
    photo: "khanpanion/award-stage",
    note: "I led the team and wrote the learning engine. When a student gets a problem wrong, it finds the missing skill and gives them a new question to try.",
  },
  {
    slug: "egovmed",
    name: "eGovMed",
    event: "eGov Hackathon PH",
    photo: "egovmed/team",
    note: "I connected eight government services and took the judges through a hospital visit, from signing in to paying for the appointment. All eight services ran live.",
  },
  {
    slug: "tumbang-preso",
    name: "Tumbang Preso",
    event: "Gear Up NCR Esports Game Dev Challenge",
    photo: "tumbang/team-stage",
    note: "We had five days to build a four-player game. I led development and handled the throwing physics, computer opponents and online matches.",
  },
  {
    slug: "glycoswarm-ai",
    name: "GlycoSwarm AI",
    event: "AMD Developer Hackathon",
    photo: "glycoswarm/atlas",
    note: "I coordinated an international team across time zones. I defined the data each of our four AI agents would send and receive so we could build them in parallel.",
  },
] as const;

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
                  I study computer science at UP Manila. I spent three years on
                  the national debate circuit and now lead AI workshops as an
                  NVIDIA Campus Ambassador.
                </p>
                <p>
                  In 2026, I led the teams behind Khanpanion, eGovMed and
                  Tumbang Preso. I pitched all three projects to the judges.
                  Each won Grand Champion.
                </p>
                <div className="ml-links">
                  <Link href="#leadership" className="textlink">
                    Projects I led <Arrow icon="down" />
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
                <figcaption>eGov Hackathon PH, 2026</figcaption>
              </figure>
            </header>

            <section
              className="leadership"
              id="leadership"
              aria-labelledby="leadership-title"
            >
              <header>
                <h2 id="leadership-title">Projects I led</h2>
                <Link className="ml-more" href="/work">
                  All projects <Arrow />
                </Link>
              </header>
              <ul>
                {leadership.map(({ slug, name, event, photo, note }) => (
                  <li key={slug}>
                    <Image
                      src={"/work/" + photo + ".webp"}
                      width={320}
                      height={200}
                      sizes="(max-width:740px) 90px, (max-width:1000px) 134px, 198px"
                      alt=""
                    />
                    <div>
                      <h3>
                        <Link href={"/work/" + slug} prefetch={false}>
                          {name} <Arrow />
                        </Link>
                      </h3>
                      <p>{event}</p>
                    </div>
                    <p>{note}</p>
                  </li>
                ))}
              </ul>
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
                    const envelope = [
                      1, 3, 10, 20, 12, 5, 1, 1, 4, 12, 27, 8, 15, 7, 3, 1, 1,
                      6, 15, 19, 5, 3, 7, 14, 6, 3, 1, 1,
                    ][Math.floor((i * 28) / 70)];
                    const h =
                      1 +
                      envelope * (0.36 + 0.64 * Math.abs(Math.cos(2.1 * i)));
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
