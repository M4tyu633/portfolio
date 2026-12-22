import localFont from "next/font/local";
import {
  Barlow_Condensed,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Newsreader,
} from "next/font/google";

export const manilaSans = localFont({
  src: [
    { path: "../../public/fonts/DMSans-400.woff2", weight: "400" },
    { path: "../../public/fonts/DMSans-550.woff2", weight: "550" },
    { path: "../../public/fonts/DMSans-640.woff2", weight: "640" },
  ],
  variable: "--font-manila",
  display: "swap",
});

export const galleryDisplay = Barlow_Condensed({
  variable: "--font-gallery",
  subsets: ["latin"],
  preload: false,
  weight: ["500", "600", "700"],
  display: "swap",
});

// Plex is the common body system. Display faces are scoped to their surfaces.
export const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  preload: false,
  weight: ["400", "500", "600"],
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  preload: false,
  weight: ["400", "500"],
  display: "swap",
});

/** The building's display face. Variable optical size, and the italic is what
 *  carries every aside in the archive. */
export const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  preload: false,
  style: ["normal", "italic"],
  display: "swap",
});

// Exact font file referenced by assets/ui/tumbang_preso.tres in the Godot build.
// Distributed with its SIL Open Font License in public/fonts.
export const daruma = localFont({
  src: "../../public/fonts/DarumadropOne-Regular.ttf",
  variable: "--font-daruma",
  weight: "400",
  display: "swap",
  preload: false,
});

// Existing civic pages share Plex Sans with product UI throughout the site.
export const franklin = plexSans;
