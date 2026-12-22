import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/chrome/Nav";
import GalleryProjects from "@/components/home/GalleryProjects";
import ManilaScene from "@/components/home/ManilaScene";
import { Arrow, Flag } from "@/components/ui/Signal";
import { contact } from "@/content/site";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="ml-home">
        <section className="ml-cover" aria-labelledby="name">
          <div className="ml-wrap">
            <div>
              <p className="ml-kicker">
                <Flag /> Manila, Philippines
              </p>
              <h1 id="name">
                Matthew
                <br />
                Labrador
                <span className="ml-point" aria-hidden="true" />
              </h1>
              <p className="ml-intro">
                I’m a software engineering intern at{" "}
                <a href="#pcx">PC&nbsp;Express</a> and an{" "}
                <a href="#nvidia">NVIDIA Campus&nbsp;Ambassador</a>. I build
                tools for retail teams and set up AI on local hardware.
              </p>
              <div className="ml-links">
                <a className="ml-button ml-primary" href="#work">
                  View work <Arrow icon="down" />
                </a>
                <a
                  className="ml-button ml-secondary"
                  href={contact.resume}
                  download
                >
                  Résumé <Arrow icon="download" />
                </a>
              </div>
            </div>
          </div>
          <ManilaScene />
        </section>
        <section
          id="work"
          className="ml-selection ml-wrap"
          aria-labelledby="work-title"
        >
          <div className="ml-sectionhead">
            <h2 id="work-title">Selected work</h2>
            <Link className="ml-more" href="/work">
              All {projects.length} projects <Arrow />
            </Link>
          </div>
          <GalleryProjects />
        </section>
        <section
          id="experience"
          className="ml-experience ml-wrap"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title">Experience</h2>
          {experience.map((job) => (
            <article className="ml-role" id={job.id} key={job.id}>
              <div className="ml-employer">
                <Image
                  className="ml-company"
                  src={job.image}
                  width={200}
                  height={56}
                  alt={job.org}
                  unoptimized
                />
                <p className="ml-date">{job.period}</p>
              </div>
              <div className="ml-duties">
                <h3>{job.role}</h3>
                <p>{job.note}</p>
                {job.details.length > 0 && (
                  <div className="ml-tasks">
                    {job.details.map((item, i) => (
                      <details key={item.title} open={i === 0}>
                        <summary>
                          {item.title}
                          <Arrow icon="plus" />
                        </summary>
                        <p>{item.text}</p>
                      </details>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>
        <section className="ml-profile ml-wrap" aria-labelledby="bio-title">
          <figure>
            <Image
              src="/work/egovmed/pitch.webp"
              width={559}
              height={730}
              alt="Matthew presenting eGovMed at the eGov Hackathon PH"
              sizes="(min-width: 761px) 30vw, 85vw"
            />
            <figcaption>
              Presenting eGovMed at eGov Hackathon PH, 2026
            </figcaption>
          </figure>
          <div>
            <h2 id="bio-title">About me</h2>
            <p>
              I study computer science at UP Manila, where I’m a University
              Scholar and a DOST scholar. Before I started competing in
              hackathons, I spent three years in debate.
            </p>
            <p>
              I still like being the one who gets up to explain how something
              works. These days that might mean walking students through a local
              AI setup or showing a room full of judges how to play a Filipino
              street game online.
            </p>
            <Link className="ml-more" href="/about">
              More about me <Arrow icon="right" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
