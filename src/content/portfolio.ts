import { champions } from "./champions";
import { scenes } from "./scenes";

// Each competition has a technical summary and a presentation photograph.
const notes = {
  khanpanion: {
    description:
      "I built a study app that turns a wrong answer into a short lesson and a new practice question.",
    presentation: {
      image: "/work/khanpanion/award-cheque.webp",
      alt: "Our team with the prize check for Khanpanion.",
      text: "I pitched our entrance exam app at the Enactus Philippines finals. We won ₱200,000.",
    },
  },
  egovmed: {
    description:
      "I connected eight government services so patients could book a hospital visit and pay by phone.",
    presentation: {
      image: "/work/egovmed/pitch.webp",
      alt: "Matthew pitching eGovMed on stage.",
      text: "I took the judges through a hospital visit, from sign-in to payment, with all eight services running live.",
    },
  },
  "tumbang-preso": {
    description:
      "I programmed the throws, bots and online matches for a four-player version of the Filipino street game.",
    presentation: {
      image: "/work/tumbang/team-stage.webp",
      alt: "Our team on stage at the Gear Up NCR awards.",
      text: "I presented our game at Gear Up NCR. We won the regional title and a spot at the national finals.",
    },
  },
};

export const projectNotes = champions.map(({ slug, name, title, event }) => {
  const { theme, example, introLink } = scenes[slug];
  return {
    ...notes[slug],
    name,
    theme,
    example,
    credit: title,
    href: "/work/" + slug,
    exercise: "/work/" + slug + introLink,
    award: "/achievements/" + event,
  };
});
export type ProjectNote = (typeof projectNotes)[number];
