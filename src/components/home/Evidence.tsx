import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
import { champions } from "@/content/champions";
import AwardsNight from "./AwardsNight";

export default function Evidence() {
  return (
    <>
      <div className="awards-lead">
        <div className="awards-heading">
          <h1>
            Awards
            <span className="ml-point" aria-hidden="true" />
          </h1>
          <p>
            In 2026, I led these three projects and pitched each one to the
            judges.
          </p>
        </div>
        <AwardsNight />
      </div>
      <div className="winners">
        {champions.map((p) => (
          <Link
            className="winner"
            key={p.event}
            href={"/achievements/" + p.event}
            prefetch={false}
          >
            <div className="winner-photo">
              <Image
                src={p.photo}
                alt={p.alt}
                fill
                sizes="(max-width:740px) 88vw, (max-width:1560px) 29vw,440px"
                loading="eager"
              />
            </div>
            <div className="winner-copy">
              <h2>
                {p.name}
                <Arrow icon="right" />
              </h2>
              <p>{p.title}</p>
              <strong>Grand Champion</strong>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
