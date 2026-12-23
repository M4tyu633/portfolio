import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/chrome/Nav";
import Image from "next/image";
import { achievementBySlug, achievementPages } from "@/content/achievements";
import { champions } from "@/content/champions";
import { Cup } from "@/components/ui/Signal";
import { site } from "@/content/site";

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
  return {
    title: `${a.title}: ${a.result}`,
    description: a.summary,
    alternates: { canonical: `${site.url}/achievements/${a.slug}` },
  };
}

const stories = {
  khanpanion: {
    intro:
      "I wanted the judges to see what happened after a student got a question wrong.",
    heading: "The missing step",
    paragraphs: [
      "A student can struggle with ratios because they missed something much earlier, like equivalent fractions. I built a map of those connections so Khanpanion can work backward from a mistake to a lesson.",
      "I led the team, wrote the learning engine and designed the interface. I also presented Khanpanion at the challenge.",
    ],
    caption: "Our team with the ₱200,000 grand prize.",
    detail: "/work/khanpanion/award-trophy.webp",
    detailAlt: "The Khan Academy Education Impact Challenge trophy.",
    outcome: "A second try",
    after:
      "After the lesson, Khanpanion gives the student two fresh problems. A hint can help someone through the lesson. Solving the next problems independently is what changes their progress.",
  },
  egovmed: {
    intro:
      "I had to show how eight services fit into one patient’s hospital visit.",
    heading: "The live demo",
    paragraphs: [
      "I wrote the patient interface and the adapters connecting eight government services. I walked the judges from sign-in through assessment, identity verification, booking, a queue number and payment on a phone.",
      "I also built a separate simulation for each service. If a sandbox went offline during the presentation, I could still demonstrate the rest of the visit.",
    ],
    caption: "Our team at eGov Hackathon PH.",
    detail: "/work/egovmed/medals.webp",
    detailAlt: "Finalists holding their medals together at eGov Hackathon PH.",
    outcome: "Before the queue",
    after:
      "We moved the assessment to the start of the visit so a patient could find the right department before leaving home. Our team proposed Philippine General Hospital as a pilot site.",
  },
  "tumbang-preso": {
    intro:
      "The first morning, we waded through knee-deep water with our laptops over our heads.",
    heading: "Building through a typhoon",
    paragraphs: [
      "The competition ran through a typhoon. Paul Andrei Recio, Clarence Pagaduan, Harry Gomez, Hans Xavier Lao and I entered as BH Studios.",
      "I spent five days building the game. Then we spent three days on site, playing matches with visitors and answering the judges’ questions.",
    ],
    caption: "BH Studios on stage after winning Gear Up NCR.",
    detail: "/work/tumbang/trophies.webp",
    detailAlt: "The trophies from Gear Up NCR.",
    outcome: "NCR’s entry at nationals",
    after:
      "Tumbang Preso became NCR’s entry for the national finals. I built the winning version in Godot and later rewrote it in Unity.",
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
            <figcaption>{win.title} 2026</figcaption>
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
