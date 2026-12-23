export type Scene = {
  name: string;
  theme: string;
  subject: string;
  filter: string;
  tag: string;
  intro: string;
  action: string;
  facts: string[];
  introLink: string;
};
export const scenes: Record<string, Scene> = {
  khanpanion: {
    name: "Khanpanion",
    theme: "khan",
    subject: "Education",
    filter: "Apps",
    tag: "Team lead & developer",
    intro:
      "I led the team and built a study app that works backward from a wrong answer to find the skill a student missed.",
    action: "Try Khanpanion",
    facts: [
      "Team lead & developer",
      "Next.js + TypeScript",
      "₱200,000 team prize",
    ],
    introLink: "#s01",
  },
  egovmed: {
    name: "eGovMed",
    theme: "gov",
    subject: "Civic technology",
    filter: "Apps",
    tag: "Full-stack developer",
    intro:
      "I connected eight government services so a patient can sign in, describe symptoms, book an appointment and pay on one phone.",
    action: "Try a sample visit",
    facts: [
      "Full-stack developer",
      "React + Express",
      "8 government integrations",
    ],
    introLink: "#s01",
  },
  "tumbang-preso": {
    name: "Tumbang Preso",
    theme: "tump",
    subject: "Multiplayer",
    filter: "Games",
    tag: "Sole developer",
    intro:
      "I built a four-player online version of the Filipino street game in five days, from the slipper physics to the multiplayer servers.",
    action: "Watch gameplay",
    facts: ["Sole developer", "Godot & ENet", "Online multiplayer"],
    introLink: "#m01",
  },
  "chip-8-emulator": {
    name: "CHIP-8",
    theme: "chip",
    subject: "Systems programming",
    filter: "Games",
    tag: "C++  /  WebAssembly",
    intro:
      "I wrote the interpreter in C++ and compiled it to WebAssembly. Play a game, freeze it and step through the instructions that drew it.",
    action: "Run the emulator",
    facts: ["35 instructions", "106 assertions", "6 original ROMs"],
    introLink: "#machine",
  },
  "glycoswarm-ai": {
    name: "GlycoSwarm AI",
    theme: "gly",
    subject: "Multi-agent systems",
    filter: "AI & data",
    tag: "AMD Developer Hackathon  ·  Research prototype",
    intro:
      "I led a team building four agents that read the same lab results in parallel. Each one shows the inputs behind its assessment.",
    action: "Explore a sample case",
    facts: ["LangGraph", "FastAPI", "Next.js"],
    introLink: "#s01",
  },
  "knee-mri-reader": {
    name: "Knee MRI Reader",
    theme: "mri",
    subject: "Computer vision",
    filter: "AI & data",
    tag: "Machine learning  /  Research viewer",
    intro:
      "I trained a model to flag 12 findings across six MRI views and built a viewer to compare its scores with the original radiology reports.",
    action: "Open the viewer",
    facts: ["4,407 studies", "12 findings", "0.843 out-of-fold macro AUC"],
    introLink: "#s01",
  },
  "heart-disease-prediction": {
    name: "CardioSense",
    theme: "cardio",
    subject: "Machine learning",
    filter: "AI & data",
    tag: "Interactive research study",
    intro:
      "I compared three models using 920 records from four hospitals. In the browser, you can change one measurement and see how it shifts the score.",
    action: "Try the model",
    facts: ["920 UCI records", "4 hospitals", "3 models compared"],
    introLink: "#s01",
  },
};
