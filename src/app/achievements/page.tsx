import type { Metadata } from "next";
import Link from "next/link";
import Evidence from "@/components/home/Evidence";
import Nav from "@/components/chrome/Nav";
import { Arrow } from "@/components/ui/Signal";
import { achievements, awardGroups } from "@/content/achievements";
import type { Achievement } from "@/content/types";

export const metadata: Metadata = {
  title: "Awards",
  alternates: { canonical: "/awards" },
  description:
    "Grand Champion at the Khan Academy Education Impact Challenge, eGov Hackathon PH and Gear Up NCR in 2026, plus other competitions, scholarships and AMD AI Academy training.",
};

export default function AchievementsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="exhibit">
        <div className="honors">
          <div className="shell ml-archive">
            <Evidence />
            {awardGroups.map((group) => (
              <section
                key={group.id}
                className="ml-results"
                aria-labelledby={`${group.id}-title`}
              >
                <div className="ml-results-head">
                  <h2 id={`${group.id}-title`}>{group.title}</h2>
                  <p>{group.intro}</p>
                </div>
                <ul>
                  {achievements
                    .filter((a) => a.group === group.id)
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
  return (
    <li id={a.slug}>
      <div className="ml-medal">
        <h3>{a.title}</h3>
        <strong>{a.result}</strong>
      </div>
      <small>
        {a.year} · {a.org}
      </small>
      <p>{a.summary}</p>
      {a.courses && (
        <ul className="ml-courses" aria-label={`${a.title} courses`}>
          {a.courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      )}
      {a.project && (
        <Link className="ml-more" href={`/work/${a.project}`}>
          View project <Arrow />
        </Link>
      )}
    </li>
  );
}
