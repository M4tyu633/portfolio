import type { Metadata } from "next";
import { site } from "./site";

/** A single canonical, social title and 1200 × 630 card per public route. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, site.url).href;
  const card = path.split("/").at(-1) || "home";
  const shareTitle = path === "/" ? site.title : title + " · " + site.name;
  const image = {
    url: new URL("/share/" + card + ".jpg", site.url).href,
    width: 1200,
    height: 630,
    alt: shareTitle,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      url,
      description,
      siteName: site.name,
      locale: site.locale,
      type:
        path.startsWith("/work/") || path.startsWith("/achievements/")
          ? "article"
          : "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
    },
  };
}
