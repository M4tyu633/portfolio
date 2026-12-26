import projectRoles from "../project-roles.json";
import type { Project } from "../types";

// The Godot competition build and associated gameplay footage.

export const tumbangPreso: Project = {
  n: "01",
  slug: "tumbang-preso",
  title: "Tumbang Preso",
  category: "Game / Multiplayer",
  year: "2026",
  world: "tumbang",
  display: "daruma",
  oneLiner:
    "A four-player online version of the Filipino street game, built in five days. Grand Champion, Gear Up NCR Esports Game Dev Challenge 2026.",
  did: "I led game development and presented the competition build.",
  outcome: "Grand Champion · Gear Up NCR 2026",
  media: {
    src: "/work/tumbang/original/round-capture.webp",
    alt: "Actual four-player Tumbang Preso gameplay from the original Godot competition recording, showing the plaza and in-game HUD.",
  },
  clip: {
    src: "/work/tumbang/match.mp4",
    poster: "/work/tumbang/match-poster.webp",
  },
  award: "Grand Champion · Gear Up NCR Esports Game Dev Challenge 2026",
  built: [
    "Godot 4.7",
    "GDScript",
    "Blender",
    "ENet",
    "UDP discovery",
    "Linux VPS",
  ],
  related: ["gear-up-ncr"],
  links: {
    download:
      "https://drive.google.com/drive/folders/1vbfB_JqTbfrG5mT_SyqvXXy4LsM6LHTy?usp=sharing",
    trailer:
      "https://drive.google.com/file/d/15yPUlkaltsnbQn5zuD2bBwSrXgxYpo9n/view?usp=drive_link",
    gameplay:
      "https://drive.google.com/file/d/1zadxFIYe46-x3y5XQiFOI0cB80uuZlGs/view?usp=drive_link",
  },
  facts: [
    { label: "My role", value: projectRoles["tumbang-preso"] },
    { label: "Event", value: "Gear Up NCR, August 6–8, 2026" },
    { label: "Result", value: "Grand Champion" },
    { label: "Nationals", value: "Selected to represent NCR" },
    { label: "Built in", value: "Five days" },
  ],

  home: {
    headline: "Five days. Four players. One tin can.",
    body: "As lead developer, I worked on gameplay, level assembly, interface, sound integration, bots, physics and multiplayer networking.",
    coda: "It won Grand Champion at Gear Up NCR.",
    figure: "tp-throw",
    figureCaption:
      "Drag back and let go. Every contact is judged twice at once, and the two answers do not always agree.",
  },

  lede: "I led development of a four-player version of the Filipino street game and presented it at Gear Up NCR.",

  sections: [
    {
      n: "01",
      heading: "Playing a match",
      blocks: [
        {
          kind: "p",
          text: "The guard protects a tin can. Other players try to knock it down with a slipper and retrieve it before they’re tagged.",
        },
      ],
    },
    {
      n: "02",
      heading: "Development",
      blocks: [
        {
          kind: "p",
          text: "I built the controls, physics, bots and multiplayer features in Godot.",
        },
      ],
    },
    {
      n: "03",
      heading: "Competition",
      blocks: [
        {
          kind: "p",
          text: "I presented Tumbang Preso at Gear Up NCR. The game was selected to represent the region at nationals.",
        },
      ],
    },
  ],
};
