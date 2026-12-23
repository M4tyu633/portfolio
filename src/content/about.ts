import type { LabEntry } from "./types";

/* /about and /lab: the two index-level pages whose content is not a project or
 * a result. */

export const about = {
  paragraphs: [
    "Some of my projects start with curiosity. I wanted to understand how an emulator works, so I wrote one. Others start with a team and a deadline, like the five days I had to build Tumbang Preso.",
    "At PC Express, the starting point is usually a spreadsheet. I work with people who plan posts, review store reports and manage products. I ask which parts take the longest and which mistakes are hardest to catch, then build a tool around their answers.",
    "I still enjoy it when someone asks a question I hadn’t thought of. It’s one reason I like presenting the software I build.",
  ],
  portrait: {
    src: "/images/profile.jpg",
    alt: "Matthew Labrador.",
  },
  /* Evidence, not maxims. Each row is one thing that actually happened on a
   * named project, so the claim underneath it is checkable. */
  evidence: [
    {
      project: "Khanpanion",
      href: "/work/khanpanion",
      label: "Learning design",
      problem: "A correct answer can hide a gap.",
      text: "If a student needed a hint, Khanpanion records that attempt separately and checks the same skill with two new problems.",
    },
    {
      project: "eGovMed",
      href: "/work/egovmed",
      label: "Patient safety",
      problem: "An AI model could underrate an emergency.",
      text: "I added rules that set a minimum urgency level from the reported symptoms. The model can raise that level but can’t lower it.",
    },
    {
      project: "Tumbang Preso",
      href: "/work/tumbang-preso",
      label: "Online play",
      problem: "Players on different networks couldn’t reach each other.",
      text: "I set up dedicated servers on a Linux VPS with join codes, so people on different connections could meet in the same match.",
    },
  ],
  /* Short annotations for a reader outside the Philippines, who has no reason
   * to know what a GWA or a DOST scholarship is. */
  credentials: [
    {
      label: "University Scholar",
      text: "Cumulative GWA of 1.0375, where 1.0 is the highest possible grade.",
    },
    {
      label: "DOST Undergraduate Scholar",
      text: "A Philippine government scholarship for science and engineering students, awarded by the Department of Science and Technology.",
    },
    {
      label: "Debate",
      text: "Quarterfinalist at the Ateneo Peace Debate after three years of national tournaments, including NASH DC, PSDC and the UP Diliman Debates.",
    },
  ],
};

/** The short timeline on /about. School first, because it dates everything. */
export const timeline: {
  period: string;
  role: string;
  org: string;
  note?: string;
}[] = [
  {
    period: "2025 – Present",
    role: "BS Computer Science",
    org: "University of the Philippines Manila",
    note: "University Scholar and DOST Undergraduate Scholar. Active in Google Developer Group and UP Socomsci.",
  },
  {
    period: "Oct 2026 – Present",
    role: "Junior Software Engineer (Intern)",
    org: "PC Express",
    note: "Internal tools, reporting dashboards, local AI and the Shopify storefront.",
  },
  {
    period: "Oct 2026 – Present",
    role: "Campus Ambassador",
    org: "NVIDIA Philippines",
    note: "Local AI applications for GeForce RTX GPUs, shown through talks, workshops and demos.",
  },
  {
    period: "2026",
    role: "Team lead and developer",
    org: "Khanpanion",
    note: "Grand Champion, Khan Academy Education Impact Challenge 2026.",
  },
  {
    period: "2026",
    role: "Full-stack developer",
    org: "eGovMed",
    note: "Grand Champion, eGov Hackathon PH 2026.",
  },
  {
    period: "2026",
    role: "Sole developer",
    org: "Tumbang Preso",
    note: "Grand Champion, Gear Up NCR Esports Game Dev Challenge 2026.",
  },
  {
    period: "2026",
    role: "Team lead",
    org: "GlycoSwarm AI",
    note: "AMD Developer Hackathon ACT II, Track 3, with an international team.",
  },
  {
    period: "2025 – 2026",
    role: "Independent AI projects",
    org: "Self-directed",
    note: "Ran models locally, built document summarizers with retrieval and compared prompts across model versions.",
  },
  {
    period: "2022 – 2025",
    role: "Class valedictorian and math team captain",
    org: "PAREF Southridge School",
  },
  {
    period: "2022 – 2025",
    role: "Competitive debater",
    org: "National tournaments in the Philippines",
  },
];

export const lab = {
  title: "Things you can poke",
  standfirst:
    "Experiments, tools and pieces of larger projects that make more sense when they're running.",
};

export const labEntries: LabEntry[] = [
  {
    n: "01",
    title: "CHIP-8, running",
    blurb:
      "The full interpreter and its debugger, compiled to WebAssembly. Six ROMs, all written by hand for this project.",
    affordance:
      "Play it, pause it, single-step it, watch the registers change.",
    href: "/work/chip-8-emulator",
    status: "live",
  },
  {
    n: "02",
    title: "Throw a tsinelas",
    blurb:
      "The contact question from Tumbang Preso, extracted. Projectile physics with both contact tests running at once.",
    affordance: "Drag back, let go, and watch the two answers disagree.",
    href: "/work/tumbang-preso#s03",
    status: "embedded",
  },
  {
    n: "03",
    title: "Contact resolution, 36 cases",
    blurb:
      "The probe that changed the game's physics, laid out. Sixteen of thirty-six area overlaps never fired, and they clustered by target.",
    affordance: "Toggle between engine callbacks and the host distance check.",
    href: "/work/tumbang-preso#s03",
    status: "diagram",
  },
  {
    n: "04",
    title: "A host cannot know its own address",
    blurb:
      "LAN discovery, four candidate interfaces, carrier-grade NAT, and the machine in Singapore that made it moot.",
    affordance: "Follow a join from the beacon to the lobby.",
    href: "/work/tumbang-preso#s05",
    status: "diagram",
  },
  {
    n: "05",
    title: "One patient, eight services",
    blurb:
      "eGovMed's route, with the government integration behind each stage.",
    affordance: "Step through it with the arrow keys.",
    href: "/work/egovmed#s01",
    status: "diagram",
  },
  {
    n: "06",
    title: "Agent topology explorer",
    blurb:
      "GlycoSwarm's actual agent graph. Four specialists in parallel, one synthesis stage.",
    affordance: "Isolate a specialist and read what it contributes.",
    href: "/work/glycoswarm-ai#s01",
    status: "diagram",
  },
];
