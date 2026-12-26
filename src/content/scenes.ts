import type { SceneName } from "@/components/scenes/pixel/PixelScene";
import { contest, forecastingBot } from "./projects/forecasting-bot";
export type Scene = {
  name: string;
  theme: SceneName;
  subject: string;
  filter: string;
  tag?: string;
  preview: string;
  intro: string;
  action: string;
  facts: string[];
  introLink: string;
  example: string;
};
export const scenes: Record<string, Scene> = {
  khanpanion: {
    name: "Khanpanion",
    theme: "khan",
    subject: "Education",
    filter: "Apps",
    preview: "Entrance exam practice that adapts to each mistake.",
    intro:
      "Khanpanion helps students study for college entrance exams. I led the team and wrote the code that picks the next question based on what a student missed.",
    action: "Open Khanpanion",
    facts: ["Next.js and TypeScript", "₱200,000 team prize"],
    introLink: "#experiment",
    example: "Solve a quadratic",
  },
  egovmed: {
    name: "eGovMed",
    theme: "gov",
    subject: "Civic technology",
    filter: "Apps",
    preview:
      "Book a hospital appointment, get a queue number and pay by phone.",
    intro:
      "Patients can find the right department, book a visit and pay by phone. I led the eGovMed team and built the booking screens and API.",
    action: "Open patient demo",
    facts: ["React and Express", "8 government services"],
    introLink: "#experiment",
    example: "Test SMS delivery",
  },
  "tumbang-preso": {
    name: "Tumbang Preso",
    theme: "tump",
    subject: "Multiplayer",
    filter: "Games",
    preview: "The Filipino street game, playable online with four players.",
    intro:
      "I led development on Tumbang Preso, an online version of the Filipino street game. I programmed the throws, bots and multiplayer matches.",
    action: "Watch gameplay",
    facts: ["Godot and ENet", "Built in five days"],
    introLink: "#s03",
    example: "Test collisions",
  },
  "forecasting-bot": {
    name: forecastingBot.title,
    theme: "court",
    subject: contest.rank,
    filter: "AI & data",
    preview: "3,880 NBA forecasts in The Forecasters Challenge.",
    intro: forecastingBot.did,
    action: "View competition",
    facts: [contest.name, contest.pool, contest.period],
    introLink: "#experiment",
    example: "Score a forecast",
  },
  "chip-8-emulator": {
    name: "CHIP-8",
    theme: "chip",
    subject: "Systems programming",
    filter: "Games",
    tag: "C++  /  WebAssembly",
    preview: "Play a CHIP-8 game and step through the instructions behind it.",
    intro:
      "I wrote a C++ interpreter, built a debugger and made six programs to test them. The same code runs on desktop and in your browser.",
    action: "Run the emulator",
    facts: ["35 instructions", "106 assertions", "6 original ROMs"],
    introLink: "#experiment",
    example: "Draw a sprite",
  },
  "glycoswarm-ai": {
    name: "GlycoSwarm AI",
    theme: "gly",
    subject: "Multi-agent systems",
    filter: "AI & data",
    tag: "AMD Developer Hackathon",
    preview: "Four AI agents analyze one lab report in parallel.",
    intro:
      "I led an international team building a diabetes research prototype. I designed four AI agents to read the same lab report independently.",
    action: "Open a lab report",
    facts: ["LangGraph", "FastAPI", "Next.js"],
    introLink: "#s01",
    example: "Disable a model",
  },
  "knee-mri-reader": {
    name: "Knee MRI Reader",
    theme: "mri",
    subject: "Computer vision",
    filter: "AI & data",
    tag: "Computer vision",
    preview: "Six MRI views alongside the original radiology report.",
    intro:
      "I trained a model to flag 12 findings on knee scans. In the viewer, you can compare each prediction with the images and the radiologist’s report.",
    action: "Open the viewer",
    facts: [
      "4,407 studies",
      "58 expert-labeled cases",
      "0.843 out-of-fold macro AUC",
    ],
    introLink: "#experiment",
    example: "Tilt the plane",
  },
  "heart-disease-prediction": {
    name: "CardioSense",
    theme: "cardio",
    subject: "Machine learning",
    filter: "AI & data",
    tag: "Machine learning",
    preview: "Compare three heart disease models on the same 920 records.",
    intro:
      "I compared three models for predicting heart disease. I built a browser demo that shows how each of 13 inputs affects the prediction.",
    action: "Open simulator",
    facts: ["920 UCI records", "4 hospitals", "3 models compared"],
    introLink: "#experiment",
    example: "Adjust heart rate",
  },
};
