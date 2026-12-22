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
      <main id="main" className="ml-archive ml-wrap">
        <header className="ml-about">
          <div>
            <h1>
              Matthew
              <br />
              Labrador
              <span className="ml-point" aria-hidden="true" />
            </h1>
            <p>
              I study computer science at the University of the Philippines
              Manila. I’m also a software engineering intern at PC Express and
              an NVIDIA Campus Ambassador.
            </p>
            <div className="ml-links">
              <Link href="/#experience" className="ml-more">
                My work at PC Express <Arrow />
              </Link>
              <a href={contact.resume} download className="ml-more">
                Résumé <Arrow icon="download" />
              </a>
            </div>
          </div>
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            width={1200}
            height={1200}
            sizes="(min-width: 800px) 25vw, 36vw"
            preload
          />
        </header>
        <div className="ml-life">
          <div>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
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
        <section className="ml-tech ml-decisions" aria-labelledby="examples">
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
      </main>
    </>
  );
}
