import { Arrow } from "@/components/ui/Signal";
import { pageMetadata } from "@/content/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/chrome/Nav";
import { ProjectImage } from "@/components/scenes/SceneControls";
import { daruma } from "@/app/fonts";
import { achievementBySlug, achievementPages } from "@/content/achievements";
import { champions } from "@/content/champions";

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
      "I led the team and pitched Khanpanion, a free entrance exam app for Grade 12 students. We won the ₱200,000 grand prize.",
    caption: "Our team at the awards ceremony, October 2026",
    heading: "A week of exam prep",
    paragraphs: [
      "Students choose an exam and the days they can study. Khanpanion builds a weekly schedule of lessons, practice questions and mock exams.",
      "I wrote the rules for choosing the next question. If a student factors a quadratic correctly but reverses the signs of the roots, the app isolates that step for practice.",
    ],
    detail: "/work/khanpanion/award-trophy.webp",
    detailAlt:
      "Our team holding the Khan Academy Education Impact Challenge trophy.",
    outcome: "Our proposal for schools",
    after:
      "We proposed guided study sessions using Khan Academy lessons and a way for schools to measure student progress.",
    cta: "See how practice works",
  },
  egovmed: {
    intro:
      "I led the team and presented the live patient app to the judges. All eight government integrations ran together during the demo.",
    caption: "Our team after the eGov Hackathon PH finals",
    heading: "Booking a hospital visit",
    paragraphs: [
      "We wanted patients to know which department to visit before they joined a queue. I built the screens and services that connect symptom assessment, identity verification, booking and payment.",
      "For the public demo I used sample records. You can walk through the same visit without submitting an ID or making a payment.",
    ],
    detail: "/work/egovmed/medals.webp",
    detailAlt: "Our five eGov Hackathon medals.",
    outcome: "The proposed pilot",
    after:
      "We proposed Philippine General Hospital as a pilot site. The version shown here is the hackathon prototype.",
    cta: "Follow a sample visit",
  },
  "tumbang-preso": {
    intro:
      "I led development and presented the game at Gear Up NCR. We won the regional title and were selected to represent NCR at the national finals in General Santos City.",
    caption: "The Tumbang Preso team at the regional awards, August 2026",
    heading: "Five days to build the game",
    paragraphs: [
      "Our entry was a four-player version of the Filipino street game. One guards a tin can while the others throw slippers and try to retrieve them without getting tagged.",
      "I programmed the throwing physics, controls and multiplayer networking in Godot. Bots fill the other three spots in a solo match.",
    ],
    detail: "/work/tumbang/trophies.webp",
    detailAlt: "The Gear Up NCR trophy, medals and certificates.",
    outcome: "After the regional finals",
    after:
      "Players competed in a tournament at UP Manila. At Intel Gamer Days, visitors played at the PC Express booth while the matches ran on the LED wall.",
    cta: "See the game",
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
      <main
        id="main"
        className={
          "event-story event-" +
          win.slug +
          (win.slug === "tumbang-preso" ? " " + daruma.variable : "")
        }
      >
        <div className="event-layout">
          <Link className="event-back" href="/awards">
            <Arrow icon="right" />
            All awards
          </Link>
          <div className="event-intro">
            <header className="event-heading">
              <p className="win-line">
                Grand Champion <span>2026</span>
              </p>
              <h1>
                {win.slug === "egovmed" ? (
                  <>
                    eGov<span>Med</span>
                  </>
                ) : (
                  win.name
                )}
              </h1>
              <p className="event-name">{win.title}</p>
              <p className="event-lead">{story.intro}</p>
              <Link
                className="event-action"
                href={"/work/" + win.slug}
                prefetch={false}
              >
                {story.cta}
                <Arrow icon="right" />
              </Link>
            </header>
            <div className="event-cover exhibit">
              <ProjectImage
                src={win.photo}
                caption={story.caption}
                alt={win.alt}
                width={win.slug === "egovmed" ? 1163 : 1600}
                height={win.slug === "egovmed" ? 776 : 1200}
                sizes="(max-width:820px) 88vw, 48vw"
                preload
              />
            </div>
          </div>
          <section className="event-account">
            <div className="event-detail exhibit">
              <ProjectImage
                src={story.detail}
                alt={story.detailAlt}
                width={
                  win.slug === "egovmed"
                    ? 651
                    : win.slug === "tumbang-preso"
                      ? 1600
                      : 1200
                }
                height={
                  win.slug === "egovmed"
                    ? 688
                    : win.slug === "tumbang-preso"
                      ? 2134
                      : 1600
                }
                sizes="(max-width:820px) 76vw, 30vw"
              />
            </div>
            <div>
              <h2>{story.heading}</h2>
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <h2>{story.outcome}</h2>
              <p>{story.after}</p>
            </div>
          </section>
          <nav className="event-next" aria-label="More work">
            <Link href={"/work/" + win.slug}>
              View {win.name}
              <Arrow />
            </Link>
            <Link href={"/achievements/" + next.event}>
              Next award <strong>{next.name}</strong>
              <Arrow icon="right" />
            </Link>
          </nav>
        </div>
      </main>
    </>
  );
}
