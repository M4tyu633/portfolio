export type Scene = {
  name: string;
  theme: string;
  subject: string;
  filter: string;
  tag: string;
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
    tag: "Team lead and developer",
    preview: "Find the skill behind a wrong answer and practice it.",
    intro:
      "When a student gets a problem wrong, Khanpanion works backward to the skill they missed. I led the team and built the learning engine.",
    action: "Try Khanpanion",
    facts: [
      "Team lead and developer",
      "Next.js and TypeScript",
      "₱200,000 grand prize",
    ],
    introLink: "#experiment",
    example: "Try a problem",
  },
  egovmed: {
    name: "eGovMed",
    theme: "gov",
    subject: "Civic technology",
    filter: "Apps",
    tag: "Full-stack developer",
    preview: "Book a hospital visit and pay from one phone.",
    intro:
      "Patients can sign in, describe symptoms, book a hospital visit and pay from one phone. I worked across the full stack and integrated the eight government services behind it.",
    action: "Try a sample visit",
    facts: [
      "Full-stack developer",
      "React and Express",
      "8 government services",
    ],
    introLink: "#experiment",
    example: "Test a booking",
  },
  "tumbang-preso": {
    name: "Tumbang Preso",
    theme: "tump",
    subject: "Multiplayer",
    filter: "Games",
    tag: "Sole developer",
    preview: "Play the Filipino street game online with four players.",
    intro:
      "The Filipino street game, rebuilt for four players online. I made it alone in five days, from the slipper physics to the multiplayer servers.",
    action: "Watch gameplay",
    facts: ["Sole developer", "Godot and ENet", "Built in five days"],
    introLink: "#s03",
    example: "Compare hits",
  },
  "chip-8-emulator": {
    name: "CHIP-8",
    theme: "chip",
    subject: "Systems programming",
    filter: "Games",
    tag: "C++  /  WebAssembly",
    preview: "Run a game and step through its instructions.",
    intro:
      "I wrote the interpreter in C++ and compiled it to WebAssembly. Play a game, freeze it and step through the instructions that drew the screen.",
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
    preview: "Trace a lab report through four specialist agents.",
    intro:
      "Four agents each read part of a lab report and assess a different diabetes-related risk. I led the team and designed the workflow so the others can finish if one is unavailable.",
    action: "Explore a sample case",
    facts: ["LangGraph", "FastAPI", "Next.js"],
    introLink: "#s01",
    example: "Switch models",
  },
  "knee-mri-reader": {
    name: "Knee MRI Reader",
    theme: "mri",
    subject: "Computer vision",
    filter: "AI & data",
    tag: "Machine learning  /  Research viewer",
    preview: "Compare 12 model scores with a radiologist’s report.",
    intro:
      "I trained a model that scores 12 findings from six MRI views, then built a viewer for comparing those scores with the original radiology reports.",
    action: "Open the viewer",
    facts: ["4,407 studies", "12 findings", "0.843 out-of-fold macro AUC"],
    introLink: "#experiment",
    example: "Tilt a scan",
  },
  "heart-disease-prediction": {
    name: "CardioSense",
    theme: "cardio",
    subject: "Machine learning",
    filter: "AI & data",
    tag: "Machine learning  /  Research demo",
    preview: "Change a measurement and see how the model responds.",
    intro:
      "I compared three models on 920 patient records from four hospitals. The browser version shows how much each measurement moves the score.",
    action: "Try the model",
    facts: ["920 UCI records", "4 hospitals", "3 models compared"],
    introLink: "#experiment",
    example: "Test the score",
  },
};
