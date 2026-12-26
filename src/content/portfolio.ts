import { championFor } from "./champions";
/** Brief first-person summaries for the homepage and project index. */
export const projectNotes = [
  {
    slug: "khanpanion",
    name: "Khanpanion",
    image: "/work/khanpanion/desk.webp",
    description:
      "I built a study app that traces mistakes back to a missing skill and gives students practice with that step.",
    presentation: {
      image: "/work/khanpanion/award-stage.webp",
      alt: "The Khan Academy Education Impact Challenge awards ceremony.",
      text: "I presented our entrance exam app at the Khan Academy Education Impact Challenge. Our team won ₱200,000.",
    },
    example: { label: "Solve a quadratic", anchor: "experiment" },
    credit: championFor("khanpanion")?.title,
    stack: "Next.js · TypeScript",
  },
  {
    slug: "egovmed",
    name: "eGovMed",
    description:
      "I connected eight government services so patients could book and pay for a hospital visit on one phone.",
    presentation: {
      image: "/work/egovmed/pitch.webp",
      alt: "Matthew pitching eGovMed on stage.",
      text: "I took the judges through a hospital visit, from sign-in to payment, with all eight services running live.",
    },
    example: { label: "Book without SMS", anchor: "experiment" },
    credit: championFor("egovmed")?.title,
    stack: "React · Express · Redis",
  },
  {
    slug: "tumbang-preso",
    name: "Tumbang Preso",
    description:
      "I built the throwing physics, computer opponents and networking for an online version of the Filipino street game.",
    presentation: {
      image: "/work/tumbang/team-stage.webp",
      alt: "Our team on stage at the Gear Up NCR awards.",
      text: "I presented our four-player game at Gear Up NCR. It was selected to represent the region at nationals.",
    },
    example: { label: "Throw a slipper", anchor: "s03" },
    credit: championFor("tumbang-preso")?.title,
    stack: "Godot · GDScript · ENet",
  },
  {
    slug: "chip-8-emulator",
    name: "CHIP-8",
    description:
      "I wrote a C++ interpreter for all 35 CHIP-8 instructions and a browser debugger that lets you step through six original programs.",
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
