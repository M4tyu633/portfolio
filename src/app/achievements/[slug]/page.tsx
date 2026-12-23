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
      "I wanted the judges to see what happens after a student gets a question wrong.",
    heading: "One wrong answer",
    paragraphs: [
      "The challenge was part of the Enactus Philippines National Competition and Innovation Summit on October 9 and 10, 2026.",
      "A student can struggle with ratios because of something they missed much earlier, like equivalent fractions. Khanpanion is built around that connection, and it was the part I most wanted the judges to understand.",
      "I led the team, built the learning engine, worked on the interface and presented the product.",
    ],
    caption: "Our team with the ₱200,000 grand prize.",
    detail: "/work/khanpanion/award-trophy.webp",
    detailAlt: "The Khanpanion team taking a selfie on stage with the trophy.",
    outcome: "After the competition",
    after:
      "Khanpanion is online and free to use. We also proposed a program for schools, with facilitator-led sessions and an evaluation of whether it helps students improve.",
  },
  egovmed: {
    intro:
      "I had to show how eight services fit into one patient’s hospital visit.",
    heading: "The live demo",
    paragraphs: [
      "I worked across the full stack and integrated the services, so I also gave the demo. On my phone, I took the judges from sign-in and symptoms to identity verification, booking, a queue number and payment.",
      "All eight services ran live. A live demo still depends on other people’s servers, so I built a sample mode for each one. If a service went offline while I was presenting, I could still show the rest of the visit.",
    ],
    caption: "Our team at eGov Hackathon PH 2026.",
    detail: "/work/egovmed/medals.webp",
    detailAlt: "Five eGov Hackathon PH medals held together in a circle.",
    outcome: "Before the queue",
    after:
      "Our idea was to assess patients before they line up, so they could find the right department before leaving home. We proposed Philippine General Hospital as a pilot site.",
  },
  "tumbang-preso": {
    intro: "We waded through knee-deep water with our laptops over our heads.",
    heading: "Three days in a typhoon",
    paragraphs: [
      "The competition ran through a typhoon. Paul Andrei Recio, Clarence Pagaduan, Harry Gomez, Hans Xavier Lao and I entered as BH Studios.",
      "I had five days to build the game. After that came three days on site, playing matches with visitors and answering the judges’ questions.",
    ],
    caption: "BH Studios on stage after winning Gear Up NCR.",
    detail: "/work/tumbang/trophies.webp",
    detailAlt: "The Gear Up NCR trophy surrounded by the team’s certificates.",
    outcome: "Representing NCR",
    after:
      "Tumbang Preso was selected to represent NCR at the national finals in General Santos City. People have also played it at PC Express’s Intel Gamer Days booth and in a tournament at UP Manila.",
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
