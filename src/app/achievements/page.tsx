import type { Metadata } from "next";
import Link from "next/link";
import Evidence from "@/components/home/Evidence";
import Nav from "@/components/chrome/Nav";
import { Arrow } from "@/components/ui/Signal";
import { achievements, receipts } from "@/content/achievements";
import type { Achievement } from "@/content/types";

export const metadata: Metadata = {
  title: "Awards",
  description:
    "Grand Champion at Gear Up NCR, eGov Hackathon PH and the Khan Academy Education Impact Challenge. More results and scholarships.",
};

const leading = [
  "khan-academy-education-impact",
  "egov-hackathon",
  "gear-up-ncr",
];
function rank(a: Achievement) {
  const i = leading.indexOf(a.slug);
  return i < 0 ? leading.length : i;
}
export default function AchievementsPage() {
  const years = Array.from(new Set(achievements.map((a) => a.year)));
  return (
    <>
      <Nav />
      <main id="main" className="ml-archive ml-wrap">
        <h1>{receipts.title}</h1>
        <Evidence />
        {years.map((year) => (
          <section
            key={year}
            className="ml-results"
            aria-labelledby={`year-${year.replaceAll(" ", "")}`}
          >
            <h2 id={`year-${year.replaceAll(" ", "")}`}>{year}</h2>
            <ul>
              {achievements
                .filter((a) => a.year === year)
                .sort((a, b) => rank(a) - rank(b))
                .map((a) => (
                  <Row item={a} key={a.slug} />
                ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}

function Row({ item: a }: { item: Achievement }) {
  const title = (
    <>
      <span>
        {a.title}
        <small>{a.org}</small>
      </span>
      <strong>{a.result}</strong>
    </>
  );
  return (
    <li id={a.slug}>
      {a.tier === "A" ? (
        <>
          <Link className="ml-medal" href={`/achievements/${a.slug}`}>
            {title}
            <Arrow />
          </Link>
          <p>{a.summary}</p>
        </>
      ) : a.tier === "B" ? (
        <details>
          <summary className="ml-medal">
            {title}
            <Arrow icon="plus" />
          </summary>
          <p>{a.summary}</p>
          {a.project && (
            <Link className="ml-more" href={`/work/${a.project}`}>
              View project <Arrow />
            </Link>
          )}
        </details>
      ) : (
        <div className="ml-medal">{title}</div>
      )}
      {a.context && <p>{a.context}</p>}
    </li>
  );
}
