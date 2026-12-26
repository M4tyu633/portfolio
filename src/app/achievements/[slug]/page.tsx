import ProjectMedal from "@/components/scenes/ProjectMedal";
import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/chrome/Nav";
import Image from "next/image";
import { achievementBySlug, achievementPages } from "@/content/achievements";
import { champions } from "@/content/champions";
import { Cup } from "@/components/ui/Signal";

export function generateStaticParams() {
  return achievementPages.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = achievementBySlug(slug);
  if (!a) return {};
  return pageMetadata(
    "/achievements/" + a.slug,
    a.result + " · " + a.title,
    a.summary ?? a.title,
  );
}

const stories = {
  khanpanion: {
    intro:
      "I led the team behind Khanpanion, a free entrance exam reviewer for Grade 12 students.",
    heading: "A study plan for Grade 12",
    paragraphs: [
      "Students choose the exam they’re preparing for and the days they can study. Khanpanion turns those choices into a weekly plan with practice questions and mock exams.",
      "I built the part that follows a wrong answer back to an earlier skill and connects it to a lesson. I also presented Khanpanion at the competition.",
    ],
    caption: "Our team received the ₱200,000 grand prize.",
    detail: "/work/khanpanion/award-trophy.webp",
    detailAlt: "The Khanpanion team celebrating on stage with the trophy.",
    detailCaption: "Khan Academy Education Impact Challenge, October 2026",
    outcome: "A plan for schools",
    after:
      "Khanpanion is free to use. Our school proposal pairs guided study sessions with Khan Academy lessons and includes an evaluation of student progress.",
  },
  egovmed: {
    intro:
      "I presented eGovMed at eGov Hackathon PH. All eight government integrations ran live.",
    heading: "One hospital visit",
    paragraphs: [
      "I built the patient workflow across the front end and backend. A patient can describe symptoms, verify their identity and book an appointment, then get a queue number and pay through the app.",
      "The public demo uses sample data. You can follow the same steps without an ID or a payment.",
    ],
    caption: "After the eGov Hackathon PH finals.",
    detail: "/work/egovmed/medals.webp",
    detailAlt: "Five eGov Hackathon PH medals held together.",
    detailCaption: "Grand Champion medals, eGov Hackathon PH",
    outcome: "Before leaving home",
    after:
      "We wanted patients to know which department to visit before joining a queue. We proposed Philippine General Hospital as a pilot site.",
  },
  "tumbang-preso": {
    intro:
      "I led development of Tumbang Preso and presented the game to the judges.",
    heading: "Four players, one can",
    paragraphs: [
      "In the street game, players throw slippers at a tin can and try to get them back without being tagged. I built a four-player version with online matches and computer-controlled opponents.",
      "The game has also been played at PC Express’s Intel Gamer Days booth and in a tournament at UP Manila.",
    ],
    caption:
      "A visitor playing Tumbang Preso at PC Express’s Intel Gamer Days booth.",
    detail: "/work/tumbang/trophies.webp",
    detailAlt: "The Gear Up NCR trophy, medals and certificates.",
    detailCaption: "Gear Up NCR, August 2026",
    outcome: "Representing NCR",
    after:
      "Tumbang Preso won the regional game development challenge and was selected to represent the National Capital Region at the national finals in General Santos City.",
  },
};

export default async function AchievementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = champions.findIndex((c) => c.event === slug);
  if (index < 0) notFound();
  const win = champions[index],
    story = stories[win.slug],
    next = champions[(index + 1) % champions.length];
  return (
    <>
      <Nav />
      <main id="main" className={"event-story event-" + win.slug}>
        <header className="event-heading">
          <Link href="/awards">← Awards</Link>
          <ProjectMedal slug={win.slug} />
          <p className="win-line">
            <Cup /> Grand Champion
          </p>
          <h1>{win.name}</h1>
          <p>{win.title} 2026</p>
        </header>
        <figure className="event-cover">
          <Image
            src={win.photo}
            alt={win.alt}
            width={win.slug === "egovmed" ? 1163 : 1600}
            height={win.slug === "egovmed" ? 776 : 1200}
            sizes="(max-width: 740px) 100vw, 85vw"
            preload
          />
          <figcaption>{story.caption}</figcaption>
        </figure>
        <section className="event-account">
          <p className="event-pull">{story.intro}</p>
          <div>
            <h2>{story.heading}</h2>
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
        <section className="event-account event-last">
          <figure className="event-trophy">
            <Image
              src={story.detail}
              alt={story.detailAlt}
              width={win.slug === "egovmed" ? 651 : 1200}
              height={win.slug === "egovmed" ? 688 : 1600}
              sizes="(max-width:740px) 79vw, 35vw"
            />
            <figcaption>{story.detailCaption}</figcaption>
          </figure>
          <div>
            <h2>{story.outcome}</h2>
            <p>{story.after}</p>
            <Link className="scene-link" href={"/work/" + win.slug}>
              Explore {win.name} ↗
            </Link>
            <Link className="scene-link" href={"/achievements/" + next.event}>
              Next award · {next.name} →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
