import Image from "next/image";
import Link from "next/link";
import { Cup, Arrow } from "@/components/ui/Signal";
import { achievementBySlug } from "@/content/achievements";
import { champions } from "@/content/champions";
function Laurel() {
  return (
    <div className="wreath" aria-hidden="true">
      <svg width="80" viewBox="0 0 85 104" fill="#ecc37d">
        <path
          d="M75 98Q9 83 29 12"
          fill="none"
          stroke="#ecc37d"
          strokeWidth="2.2"
        />
        {Array.from({ length: 7 }, (_, i) => {
          const t = 0.05 + i * 0.131,
            u = 1 - t,
            x = 75 * u * u + 18 * t * u + 29 * t * t,
            y = 98 * u * u + 166 * t * u + 12 * t * t;
          return (
            <g
              className="leaf"
              key={i}
              transform={`translate(${x} ${y}) rotate(${-77 + 100 * t})`}
              style={{ animationDelay: i * 0.075 + "s" }}
            >
              <path d="M-1 -1Q-15 -2 -17 -20Q-1 -15 -1 -1M1 -1Q14 -2 15 -17Q4 -13 1 -1" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
export default function Evidence() {
  return (
    <>
      <header>
        <Laurel />
        <h1>Awards</h1>
        <Laurel />
      </header>
      <p className="honors-intro">
        Three winning entries in education, health care and game development.
      </p>
      <div className="podium">
        {champions.map((p) => (
          <Link
            className="award"
            key={p.name}
            href={"/achievements/" + p.event}
            prefetch={false}
          >
            <div className="award-shot">
              <Image
                src={p.photo}
                width={800}
                height={600}
                alt={p.alt}
                sizes="(max-width: 740px) 88vw, 30vw"
              />
            </div>
            <span className="tag win-line">
              <Cup /> Grand Champion · 2026
            </span>
            <h2>{p.title}</h2>
            <p>{achievementBySlug(p.event)?.summary}</p>
            <span className="awardname">
              {p.name}
              <Arrow />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
