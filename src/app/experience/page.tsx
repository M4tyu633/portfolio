import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/chrome/Nav";
import Link from "next/link";
import Mainboard from "@/components/scenes/Mainboard";
import { ScenePause } from "@/components/scenes/SceneControls";
import { experience } from "@/content/experience";
import { contact } from "@/content/site";
import { Arrow } from "@/components/ui/Signal";
export const metadata: Metadata = pageMetadata(
  "/experience",
  "Experience",
  "I designed and built PC Express’s new Shopify storefront, personalization engines and marketing platform. I also teach local AI as an NVIDIA Campus Ambassador.",
);
export default function Experience() {
  return (
    <>
      <Nav />
      <main className="exhibit" id="main">
        <div className="career">
          <div className="shell">
            <header className="career-title">
              <div className="career-heading">
                <h1>
                  Experience
                  <span className="ml-point" aria-hidden="true" />
                </h1>
                <div className="browse">
                  <a href="#pcx">
                    PC Express <Arrow icon="down" />
                  </a>
                  <a href="#nvidia">
                    NVIDIA <Arrow icon="down" />
                  </a>
                  <ScenePause />
                </div>
              </div>
              <div className="desk-art" aria-hidden="true">
                <Image
                  src="/manila/desk.png"
                  width={268}
                  height={92}
                  preload
                  unoptimized
                  alt=""
                />
                <svg
                  viewBox="0 0 268 92"
                  fill="none"
                  shapeRendering="crispEdges"
                >
                  <g className="desk-steam" stroke="#ffdebb" strokeWidth=".9">
                    <path d="M79 59v-3h1v-3h-2v-3h1v-2" />
                    <path d="M83 58v-3h1v-2h-2v-2h1v-2" />
                  </g>
                  <path
                    className="desk-caret"
                    d="M133 57h2v3h-2z"
                    fill="#ffdc89"
                  />
                  <path
                    className="desk-led"
                    d="M194 73h5v1h-5z"
                    fill="#9affbd"
                  />
                  <g className="desk-task" fill="#ffdb94">
                    <path d="M131 52h9v1h-9z M143 52h6v1h-6z" />
                    <path d="M129 55h5v1h-5z M138 55h4v1h-4z" />
                  </g>
                </svg>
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
                  {job.highlights?.map((group) => (
                    <div className="role-highlights" key={group[0].id}>
                      {group.map((item) => (
                        <section id={item.id} key={item.id}>
                          <h3>{item.title}</h3>
                          <p>{item.text}</p>
                        </section>
                      ))}
                    </div>
                  ))}
                  {job.details && (
                    <div className="job-details">
                      {job.details.map((item) => (
                        <details key={item.title}>
                          <summary>{item.title}</summary>
                          <div>{item.text}</div>
                        </details>
                      ))}
                    </div>
                  )}
                  {job.id === "nvidia" && (
                    <Link className="ml-more" href="/about#speaking">
                      See my speaking topics <Arrow icon="right" />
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
