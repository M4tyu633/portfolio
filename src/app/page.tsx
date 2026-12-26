import { ForecastFeature } from "@/components/scenes/ForecastArt";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/chrome/Nav";
import GalleryProjects from "@/components/home/GalleryProjects";
import ManilaScene from "@/components/home/ManilaScene";
import { Arrow, Flag, Cup } from "@/components/ui/Signal";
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
                <Link href="/experience#pcx">PC&nbsp;Express</Link> and an{" "}
                <Link href="/experience#nvidia">
                  NVIDIA Campus&nbsp;Ambassador
                </Link>
                . I led development on two of my winning projects and pitched
                all three to the judges.
              </p>
              <Link href="/awards" className="ml-wins">
                <Cup />
                Three Grand Champion wins in 2026 <Arrow />
              </Link>
              <div className="ml-links">
                <Link className="ml-button ml-primary" href="/work">
                  View work <Arrow icon="right" />
                </Link>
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
          <ForecastFeature />
        </section>
        <section
          id="experience"
          className="ml-experience ml-wrap"
          aria-labelledby="experience-title"
        >
          <div className="ml-sectionhead">
            <h2 id="experience-title">Experience</h2>
            <Link href="/experience" className="ml-more">
              View experience <Arrow />
            </Link>
          </div>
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
                <p>{job.summary}</p>
                <Link className="ml-more" href={`/experience#${job.id}`}>
                  My work at {job.id === "pcx" ? "PC Express" : "NVIDIA"}{" "}
                  <Arrow icon="right" />
                </Link>
              </div>
            </article>
          ))}
        </section>
        <section className="ml-profile ml-wrap" aria-labelledby="bio-title">
          <figure>
            <Image
              src="/images/profile.jpg"
              width={900}
              height={900}
              alt="Matthew Labrador"
              sizes="(max-width:740px) 144px, 298px"
            />
          </figure>
          <div>
            <h2 id="bio-title">About me</h2>
            <p>
              I’m a computer science student at UP Manila and a DOST scholar. I
              spent three years in competitive debate before my first hackathon.
            </p>
            <p>
              At the AMD Developer Hackathon, I led an international team across
              time zones. I also give NVIDIA workshops on running AI locally,
              from a first demo for beginners to technical sessions for
              developers.
            </p>
            <div className="ml-links">
              <Link className="ml-more" href="/about">
                More about me <Arrow icon="right" />
              </Link>
              <Link className="ml-more" href="/about#leadership">
                Leadership and speaking <Arrow icon="right" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
