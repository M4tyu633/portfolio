import { championFor } from "./champions";
/** Brief first-person summaries for the homepage and project index. */
export const projectNotes = [
  {
    slug: "khanpanion",
    name: "Khanpanion",
    image: "/work/khanpanion/desk.webp",
    description:
      "I led the team and built the learning engine that traces a student’s mistake to the earlier skill they need to practice.",
    presentation: {
      image: "/work/khanpanion/award-stage.webp",
      alt: "The Khan Academy Education Impact Challenge awards ceremony.",
      text: "I showed the judges how a wrong answer about ratios could lead a student back to an earlier lesson on fractions.",
    },
    example: { label: "Try a math problem", anchor: "experiment" },
    credit: championFor("khanpanion")?.title,
    stack: "Next.js · TypeScript",
  },
  {
    slug: "egovmed",
    name: "eGovMed",
    description:
      "I worked across the full stack and integrated eight government services, so one app can take a patient from sign-in to payment.",
    presentation: {
      image: "/work/egovmed/pitch.webp",
      alt: "Matthew pitching eGovMed on stage.",
      text: "On my phone, I took the judges through one patient’s visit, from signing in to paying. All eight government services ran live.",
    },
    example: { label: "Simulate a missed text", anchor: "experiment" },
    credit: championFor("egovmed")?.title,
    stack: "React · Express · Redis",
  },
  {
    slug: "tumbang-preso",
    name: "Tumbang Preso",
    description:
      "As lead developer, I built the slipper physics, bots and online multiplayer for this four-player Filipino street game in five days.",
    presentation: {
      image: "/work/tumbang/event-wall.webp",
      alt: "Tumbang Preso running on the main display at Intel Gamer Days.",
      text: "I presented the game to the judges and answered their questions. Over three days on site, I also ran matches for visitors.",
    },
    example: { label: "Compare the hit tests", anchor: "s03" },
    credit: championFor("tumbang-preso")?.title,
    stack: "Godot · GDScript · ENet",
  },
  {
    slug: "chip-8-emulator",
    name: "CHIP-8",
    description:
      "I wrote a C++ interpreter for all 35 CHIP-8 instructions and a browser debugger that lets you step through six original games.",
    image: "/work/chip8/cartridges.webp",
    stack: "C++ · Raylib · WebAssembly",
  },
  {
    slug: "glycoswarm-ai",
    name: "GlycoSwarm AI",
    description:
      "I led a team building a research prototype where four AI agents examine different diabetes risks in parallel. You can trace each result back to the data it used.",
    image: "/work/glycoswarm/atlas.webp",
    stack: "Python · LangGraph · Ollama",
  },
  {
    slug: "knee-mri-reader",
    name: "Knee MRI Reader",
    description:
      "I trained models to flag 12 findings in knee scans and built a viewer for comparing the predictions with the original reports. The model achieved a strict out-of-fold macro AUC of 0.843.",
    image: "/work/knee-mri/viewer.webp",
    stack: "Python · PyTorch · ONNX",
  },
  {
    slug: "heart-disease-prediction",
    name: "CardioSense",
    description:
      "I compared models using 920 UCI records and built a research demo that shows how each measurement changes a prediction in your browser.",
    image: "/work/heart/simulator.webp",
    stack: "Python · scikit-learn · pandas",
  },
];
