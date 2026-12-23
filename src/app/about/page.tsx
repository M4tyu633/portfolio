import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/chrome/Nav";
import { about, timeline } from "@/content/about";
import { certifications, contact } from "@/content/site";
import { Arrow } from "@/components/ui/Signal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Junior Software Engineer (Intern) at PC Express, NVIDIA Campus Ambassador and BS Computer Science student at UP Manila.",
};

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
                  I study computer science at UP Manila. I design interfaces and
                  build tools at PC Express. As an NVIDIA Campus Ambassador, I
                  show people what they can do with AI on their own hardware.
                </p>
                <p>
                  I spent three years in competitive debate before entering
                  hackathons. At eGov Hackathon PH, I got to write the code
                  connecting eight government services and then give the live
                  demo to the judges.
                </p>
                <div className="ml-links">
                  <Link href="/experience" className="textlink">
                    Where I work <Arrow />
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
                  alt="Matthew presenting eGovMed"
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
            <div className="ml-life">
              <div>
                <div className="bio-id">
                  <Image
                    alt={about.portrait.alt}
                    src={about.portrait.src}
                    width={1200}
                    height={1200}
                    sizes="85px"
                  />
                  <h2>University of the Philippines Manila</h2>
                </div>
                <p>BS Computer Science, expected May 2029</p>
                <p>{about.paragraphs[0]}</p>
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
              className="ml-tech ml-decisions"
              aria-labelledby="examples"
            >
              <h2 id="examples">Engineering decisions</h2>
              <dl>
                {about.evidence.map((e) => (
                  <div key={e.label}>
                    <dt>
                      <Link className="ml-more" href={e.href}>
                        {e.project} <Arrow />
                      </Link>
                    </dt>
                    <dd>
                      <strong>{e.problem}</strong>
                      {e.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section
              id="timeline"
              className="ml-tech ml-history"
              aria-labelledby="history"
            >
              <h2 id="history">Experience and education</h2>
              <dl>
                {timeline.map((t) => (
                  <div key={t.period + t.org}>
                    <dt>{t.period}</dt>
                    <dd>
                      <strong>{t.role}</strong>
                      {t.org}
                      {t.note && <p>{t.note}</p>}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="ml-cert">
              <h3>Certifications</h3>
              <p>{certifications.join(" · ")}</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
