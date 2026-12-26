import { contest, forecastingBot } from "./projects/forecasting-bot";
export type Scene = {
  name: string;
  theme: string;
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
    preview: "A study app that finds the skill behind a wrong answer.",
    intro:
      "I led the team behind this free college entrance exam reviewer. My learning engine uses a student’s mistakes to choose what they practice next.",
    action: "Try Khanpanion",
    facts: ["Next.js and TypeScript", "₱200,000 grand prize"],
    introLink: "#experiment",
    example: "Try a problem",
  },
  egovmed: {
    name: "eGovMed",
    theme: "gov",
    subject: "Civic technology",
    filter: "Apps",
    preview: "A hospital visit from sign-in to payment on one phone.",
    intro:
      "I built the patient workflow for a hospital visit. Patients can describe symptoms, verify their identity, book an appointment and pay from one phone.",
    action: "Try a sample visit",
    facts: ["React and Express", "8 government services"],
    introLink: "#experiment",
    example: "Test a booking",
  },
  "tumbang-preso": {
    name: "Tumbang Preso",
    theme: "tump",
    subject: "Multiplayer",
    filter: "Games",
    preview: "A Filipino street game for four players online.",
    intro:
      "I led development of a four-player version of the Filipino street game. You can play against bots or join a match with friends.",
    action: "Watch gameplay",
    facts: ["Godot and ENet", "Built in five days"],
    introLink: "#s03",
    example: "Try a throw",
  },
  "forecasting-bot": {
    name: forecastingBot.title,
    theme: "court",
    subject: contest.rank,
    filter: "AI & data",
    preview: "NBA probabilities for The Forecasters Challenge.",
    intro: forecastingBot.did,
    action: "View competition",
    facts: [contest.name, contest.pool, contest.period],
    introLink: "#experiment",
    example: "Try a forecast",
  },
  "chip-8-emulator": {
    name: "CHIP-8",
    theme: "chip",
    subject: "Systems programming",
    filter: "Games",
    tag: "C++  /  WebAssembly",
    preview: "A C++ interpreter with a debugger you can run in your browser.",
    intro:
      "I wrote a CHIP-8 interpreter and a debugger in C++. The same code runs on a desktop or in a browser through WebAssembly.",
    action: "Run the emulator",
    facts: ["35 instructions", "106 assertions", "6 original ROMs"],
    introLink: "#experiment",
    example: "Draw pixels",
  },
  "glycoswarm-ai": {
    name: "GlycoSwarm AI",
    theme: "gly",
    subject: "Multi-agent systems",
    filter: "AI & data",
    tag: "AMD Developer Hackathon  ·  Research prototype",
    preview: "Four AI agents analyze one lab report in parallel.",
    intro:
      "I led an international team building a research prototype for diabetes risk assessment. I designed the four specialist agents to work independently, so one timeout leaves the other results intact.",
    action: "Explore a sample case",
    facts: ["LangGraph", "FastAPI", "Next.js"],
    introLink: "#s01",
    example: "Test a timeout",
  },
  "knee-mri-reader": {
    name: "Knee MRI Reader",
    theme: "mri",
    subject: "Computer vision",
    filter: "AI & data",
    tag: "Computer vision  /  Research viewer",
    preview: "Six MRI views alongside the original radiology report.",
    intro:
      "I trained a model to score knee MRI findings and built a viewer that puts the images, predictions and radiologist’s report side by side.",
    action: "Open the viewer",
    facts: ["4,407 studies", "12 findings", "0.843 out-of-fold macro AUC"],
    introLink: "#experiment",
    example: "Tilt a scan plane",
  },
  "heart-disease-prediction": {
    name: "CardioSense",
    theme: "cardio",
    subject: "Machine learning",
    filter: "AI & data",
    tag: "Machine learning  /  Research demo",
    preview: "An interactive look at how 13 inputs shape a model’s score.",
    intro:
      "Two models scored almost identically on my test set. I chose logistic regression for the browser so you can see what each measurement adds to a prediction.",
    action: "Try the model",
    facts: ["920 UCI records", "4 hospitals", "3 models compared"],
    introLink: "#experiment",
    example: "Change one input",
  },
};
