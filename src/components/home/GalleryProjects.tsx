import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
import { projectNotes } from "@/content/portfolio";

function Poster({ slug, image }: { slug: string; image?: string }) {
  const sizes = "(max-width: 740px) 88vw, (max-width: 1500px) 29vw, 455px";
  if (image)
    return (
      <div className="ml-poster ml-screen">
        <Image src={image} alt="" fill sizes={sizes} />
      </div>
    );
  if (slug === "khanpanion")
    return (
      <div className="ml-poster ml-khan">
        <Image
          src="/work/khanpanion/logo-reverse.svg"
          alt=""
          width={329}
          height={64}
        />
        <Image
          src="/work/khanpanion/explore.jpg"
          alt=""
          width={1440}
          height={900}
          sizes={sizes}
        />
      </div>
    );
  if (slug === "egovmed")
    return (
      <div className="ml-poster ml-gov">
        {["home", "booking"].map((frame) => (
          <Image
            key={frame}
            src={`/work/egovmed/demo-${frame}.webp`}
            width={390}
            height={844}
            alt=""
            sizes="(max-width: 740px) 32vw, 15vw"
          />
        ))}
      </div>
    );
  return (
    <div className="ml-poster ml-tump">
      <Image src="/work/tumbang/backdrop.webp" fill sizes={sizes} alt="" />
      <Image
        src="/work/tumbang/wordmark.webp"
        width={900}
        height={300}
        sizes="(max-width: 740px) 50vw, 17vw"
        alt=""
      />
    </div>
  );
}

function Cup() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      fill="currentColor"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
    >
      <path
        fillRule="evenodd"
        d="M4 1h8v1h3v4h-1v1h-1v1h-2v1h-1v1H9v2h2v1h1v2H4v-2h1v-1h2v-2H6V9H5V8H3V7H2V6H1V2h3zm-2 2v3h1v1h2V6H4V3zm10 0v3h-1v1h2V6h1V3z"
      />
      <path d="M5 2h2v4H6V5H5z" fill="#fff5c9" />
    </svg>
  );
}

export default function GalleryProjects({ all = false }: { all?: boolean }) {
  return (
    <div className="ml-projects">
      {projectNotes.slice(0, all ? projectNotes.length : 3).map((project) => (
        <article
          className={project.image ? "ml-project ml-extra" : "ml-project"}
          key={project.slug}
        >
          <Poster slug={project.slug} image={project.image} />
          <div className="ml-caption">
            <h3>
              <Link prefetch={false} href={`/work/${project.slug}`}>
                {project.name} <Arrow />
              </Link>
            </h3>
            <p>{project.description}</p>
            {all && <span className="ml-stack">{project.stack}</span>}
            {project.credit && (
              <div className="ml-prize">
                <Cup />
                <span>
                  <strong>Grand Champion</strong>
                  {project.credit}
                </span>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
