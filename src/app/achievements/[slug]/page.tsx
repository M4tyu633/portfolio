import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/chrome/Nav";
import Image from "next/image";
import { achievementBySlug, achievementPages } from "@/content/achievements";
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

export default async function AchievementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = achievementBySlug(slug);
  if (!a || a.tier !== "A") notFound();
  const gear = slug === "gear-up-ncr";
  return (
    <>
      <Nav />
      <main
        id="main"
        className={`event-story ${gear ? "event-gear" : "event-egov"}`}
      >
        <header className="event-heading">
          <Link href="/achievements">← Awards</Link>
          <p>
            {a.title} · {a.year}
          </p>
          <h1>{gear ? "Tumbang Preso" : "Presenting eGovMed"}</h1>
          <p>
            {gear
              ? "BH Studios / 6–8 August 2026 / Gear Up NCR"
              : "BH Studios / UP Manila / eGov Hackathon PH 2026"}
          </p>
        </header>
        {gear ? (
          <figure className="event-cover">
            <Image
              src="/work/tumbang/team-stage.webp"
              alt="BH Studios together at Gear Up NCR"
              width={1600}
              height={1067}
              sizes="100vw"
            />
            <figcaption>
              The team at Gear Up NCR. Grand Champion, and a place at the
              national finals.
            </figcaption>
          </figure>
        ) : (
          <>
            <div className="event-result">
              <h2>Grand Champion</h2>
              <div>
                <p>
                  eGovMed put assessment before the queue. I delivered the pitch
                  and live product demo to the judging panel.
                </p>
              </div>
            </div>
          </>
        )}
        <section className="event-account">
          <p className="event-pull">
            {gear
              ? "The first morning, we waded through knee-deep water with our laptops over our heads."
              : "I had to show how eight services fit into one patient’s hospital visit."}
          </p>
          <div>
            <h2>{gear ? "Building through a typhoon" : "The live demo"}</h2>
            <p>
              {gear
                ? "The competition ran through a typhoon. Paul Andrei Recio, Clarence Pagaduan, Harry Gomez, Hans Xavier Lao and I entered as BH Studios."
                : "I worked full-stack on eGovMed and owned all eight government integrations. The demo followed one patient from sign-in through triage, identity verification, booking, a queue number and payment."}
            </p>
            <p>
              {gear
                ? "I spent five days building the game. Then we spent three days on site, playing matches with visitors and answering the judges’ questions."
                : "I wrote adapters for both live and simulated services. If one sandbox went offline, I could still walk the judges through the rest of the visit."}
            </p>
          </div>
        </section>
        {gear && (
          <figure className="event-trophy">
            <Image
              src="/work/tumbang/trophies.webp"
              alt="The trophies from Gear Up NCR"
              width={1600}
              height={1200}
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <figcaption>Grand Champion · Gear Up NCR</figcaption>
          </figure>
        )}
        <section className="event-account">
          <h2>{gear ? "NCR’s entry at nationals" : "After the hackathon"}</h2>
          <div>
            <p>
              {gear
                ? "Tumbang Preso became NCR’s entry for the national finals. I built the winning version in Godot and later rewrote it in Unity."
                : "eGovMed won Grand Champion at eGov Hackathon PH. Our team proposed Philippine General Hospital as a pilot site."}
            </p>
            <Link
              className="scene-link"
              href={gear ? "/work/tumbang-preso" : "/work/egovmed"}
            >
              How the project was built ↗
            </Link>
            <Link
              className="scene-link"
              href={
                gear
                  ? "/achievements/egov-hackathon"
                  : "/achievements/gear-up-ncr"
              }
            >
              Another day in the room →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
