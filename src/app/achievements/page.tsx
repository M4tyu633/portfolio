import { champions } from "@/content/champions";
import type { Metadata } from "next";
import Link from "next/link";
import Evidence from "@/components/home/Evidence";
import Nav from "@/components/chrome/Nav";
import { Arrow } from "@/components/ui/Signal";
import { achievements } from "@/content/achievements";
import type { Achievement } from "@/content/types";

export const metadata: Metadata = {
  title: "Awards",
  alternates: { canonical: "/awards" },
  description:
    "Grand Champion at the Khan Academy Education Impact Challenge, eGov Hackathon PH and Gear Up NCR in 2026, plus scholarships and other results.",
};

const leading: string[] = champions.map((w) => w.event);
function rank(a: Achievement) {
  const i = leading.indexOf(a.slug);
  return i < 0 ? leading.length : i;
}
export default function AchievementsPage() {
  const years = Array.from(new Set(achievements.map((a) => a.year)));
  return (
    <>
      <Nav />
      <main id="main" className="exhibit">
        <div className="honors">
          <div className="shell ml-archive">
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
          </div>
        </div>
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
