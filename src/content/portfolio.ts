import { championFor } from "./champions";
/** Brief first-person summaries for the homepage and project index. */
export const projectNotes = [
  {
    slug: "khanpanion",
    name: "Khanpanion",
    image: "/work/khanpanion/desk.webp",
    description:
      "I led the team and wrote the engine that turns a wrong answer into a practice problem for the skill a student missed.",
    presentation: {
      image: "/work/khanpanion/award-stage.webp",
      alt: "The Khan Academy Education Impact Challenge awards ceremony.",
      text: "I pitched Khanpanion, a free entrance exam reviewer with a study plan built around each student’s schedule.",
    },
    example: { label: "Try a practice question", anchor: "experiment" },
    credit: championFor("khanpanion")?.title,
    stack: "Next.js · TypeScript",
  },
  {
    slug: "egovmed",
    name: "eGovMed",
    description:
      "I connected eight government services in one app so patients can book a hospital visit and pay from their phone.",
    presentation: {
      image: "/work/egovmed/pitch.webp",
      alt: "Matthew pitching eGovMed on stage.",
      text: "I gave the live demo at eGov Hackathon PH. All eight integrations worked together in a single patient workflow.",
    },
    example: { label: "Try booking without SMS", anchor: "experiment" },
    credit: championFor("egovmed")?.title,
    stack: "React · Express · Redis",
  },
  {
    slug: "tumbang-preso",
    name: "Tumbang Preso",
    description:
      "I led development of this four-player Filipino street game, including the throwing physics, bots and networking.",
    presentation: {
      image: "/work/tumbang/event-wall.webp",
      alt: "Tumbang Preso running on the main display at Intel Gamer Days.",
      text: "I was the lead developer and presenter at Gear Up NCR. The game was selected to represent the region at nationals.",
    },
    example: { label: "Try a throw", anchor: "s03" },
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
