import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/chrome/Nav";
import Link from "next/link";
import ReportExample from "@/components/work/ReportExample";
import Mainboard from "@/components/scenes/Mainboard";
import { ScenePause } from "@/components/scenes/SceneControls";
import { experience } from "@/content/experience";
import { contact } from "@/content/site";
import { Arrow } from "@/components/ui/Signal";
export const metadata: Metadata = pageMetadata(
  "/experience",
  "Experience",
  "I build retail tools and interfaces as a Junior Software Engineer (Intern) at PC Express and demonstrate local AI as an NVIDIA Campus Ambassador.",
);
export default function Experience() {
  return (
    <>
      <Nav />
      <main className="exhibit" id="main">
        <div className="career">
          <div className="shell">
            <header className="career-title">
              <h1>
                Experience<span>.</span>
              </h1>
              <div className="browse">
                <a href="#nvidia">NVIDIA ↓</a>
                <ScenePause />
              </div>
            </header>
            {experience.map((job) => (
              <section className="career-row" key={job.id} id={job.id}>
                <div className="role">
                  <div className="org">
                    <Image
                      src={job.image}
                      width={200}
                      height={57}
                      unoptimized
                      alt={job.org}
                    />
                    <time>{job.period}</time>
                  </div>
                  <h2>
                    {job.id === "pcx" ? (
                      <>
                        Junior Software Engineer <em>(Intern)</em>
                      </>
                    ) : (
                      job.role
                    )}
                  </h2>
                  <p>{job.note}</p>
                  {job.id === "pcx" && <ReportExample />}
                  <div className="job-details">
                    {job.details.map((item, i) => (
                      <details
                        key={item.title}
                        open={i === 0 && job.id === "pcx"}
                      >
                        <summary>{item.title}</summary>
                        <div>{item.text}</div>
                      </details>
                    ))}
                  </div>
                  {job.id === "nvidia" && (
                    <Link className="ml-more" href="/about#speaking">
                      Talks and workshops <Arrow icon="right" />
                    </Link>
                  )}
                </div>
                {job.id === "nvidia" && (
                  <div className="hardware nv" aria-hidden="true">
                    <Mainboard />
                  </div>
                )}
              </section>
            ))}
            <a className="ml-more" href={contact.resume} download>
              Download résumé <Arrow icon="download" />
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
