import { championFor } from "./champions";
/** Brief first-person summaries for the homepage and project index. */
export const projectNotes = [
  {
    slug: "khanpanion",
    name: "Khanpanion",
    description:
      "I led the team and built the learning engine that traces a wrong answer back to a missing skill, then gives the student fresh practice.",
    credit: championFor("khanpanion")?.title,
    stack: "Next.js · TypeScript",
  },
  {
    slug: "egovmed",
    name: "eGovMed",
    description:
      "I connected eight government services so patients could verify their identity, book a visit and pay in one app.",
    credit: championFor("egovmed")?.title,
    stack: "React · Express · Redis",
  },
  {
    slug: "tumbang-preso",
    name: "Tumbang Preso",
    description:
      "I built a four-player version of the Filipino street game in five days, from the physics of a slipper throw to the online lobbies.",
    credit: championFor("tumbang-preso")?.title,
    stack: "Godot · GDScript · ENet",
  },
  {
    slug: "chip-8-emulator",
    name: "CHIP-8",
    description:
      "I wrote a C++ interpreter for all 35 CHIP-8 instructions and a browser debugger that lets you step through six original games.",
    image: "/work/chip8/arcade.webp",
    stack: "C++ · Raylib · WebAssembly",
  },
  {
    slug: "glycoswarm-ai",
    name: "GlycoSwarm AI",
    description:
      "I led a team building a research prototype where four AI agents examine different diabetes risks in parallel. You can trace each result back to the data it used.",
    image: "/work/glycoswarm/home.webp",
    stack: "Python · LangGraph · Ollama",
  },
  {
    slug: "knee-mri-reader",
    name: "Knee MRI Reader",
    description:
      "I trained models to flag 12 findings in knee scans and built a viewer for comparing the predictions with the original reports. The model achieved a strict out-of-fold macro AUC of 0.843.",
    image: "/work/knee-mri/station.webp",
    stack: "Python · PyTorch · ONNX",
  },
  {
    slug: "heart-disease-prediction",
    name: "CardioSense",
    description:
      "I compared models using 920 UCI records and built a research demo that shows how each measurement changes a prediction in your browser.",
    image: "/work/heart/station.webp",
    stack: "Python · scikit-learn · pandas",
  },
];
