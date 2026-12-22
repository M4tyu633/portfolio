import { experience } from "./experience";
import type { LabEntry } from "./types";

/* /about and /lab: the two index-level pages whose content is not a project or
 * a result. */

export const about = {
  paragraphs: [
    "At PC Express, I work with people who plan posts, review store reports and manage products. A lot of my work starts with a spreadsheet. I ask which parts take the longest and what mistakes are hardest to catch, then build a tool around the answers.",
    "As an NVIDIA Campus Ambassador, I teach students how to run AI models on their own machines. I also build local AI applications for businesses, from document search to review tools that let a staff member check the model’s suggestions.",
    "Before computer science, I spent three years in competitive debate. I still enjoy the part where someone asks a question I hadn’t thought of. It’s one reason I like presenting the software I build.",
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
      problem: "How can we tell if a student can solve a problem on their own?",
      text: "I track assisted attempts separately. After a hint, Khanpanion checks the same skill with two fresh questions before it records progress.",
    },
    {
      project: "eGovMed",
      href: "/work/egovmed",
      label: "Patient safety",
      problem: "An AI triage model could under-rate a real emergency.",
      text: "I added rules that set a minimum urgency level from the reported symptoms. The model can raise that level, but a bad response can’t lower it.",
    },
    {
      project: "Tumbang Preso",
      href: "/work/tumbang-preso",
      label: "Online play",
      problem:
        "Players on different home and mobile networks couldn’t reach each other.",
      text: "I deployed dedicated game servers on a Linux VPS with join codes, so four players on any network can meet in the same match.",
    },
  ],
  /* Short annotations for a reader outside the Philippines, who has no reason
   * to know what a GWA or a DOST scholarship is. */
  credentials: [
    {
      label: "University Scholar",
      text: "Cumulative GWA 1.0375. On the UP scale 1.0 is the highest possible grade. Expected BSCS 2029.",
    },
    {
      label: "DOST Undergraduate Scholar",
      text: "A Philippine government scholarship for students in science and engineering, awarded by the Department of Science and Technology.",
    },
    {
      label: "Debate",
      text: "NASH DC, PSDC, UP Diliman Debates, XSDC, ASDC. Quarterfinalist at the Ateneo Peace Debate.",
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
    period: "2025 – present",
    role: "BS Computer Science, University Scholar",
    org: "University of the Philippines Manila",
    note: "DOST Undergraduate Scholar. Active in Google Developer Group and UP Socomsci.",
  },
  ...experience,
  {
    period: "2026",
    role: "Team lead and developer",
    org: "Khanpanion",
    note: "Grand Champion, Khan Academy Education Impact Challenge 2026.",
  },
  {
    period: "2026",
    role: "Lead developer",
    org: "Gear Up NCR Esports Game Dev Challenge",
    note: "Grand Champion, and the region's entry at the national finals.",
  },
  {
    period: "2026",
    role: "Full-stack developer · service integrations",
    org: "eGov Hackathon PH",
    note: "Grand Champion, eGov Hackathon PH 2026.",
  },
  {
    period: "2026",
    role: "Lead developer",
    org: "AMD Developer Hackathon ACT II, Track 3",
    note: "Led an international, cross-timezone team building GlycoSwarm AI.",
  },
  {
    period: "2025 – 2026",
    role: "AI application and LLM work",
    org: "Independent",
    note: "Tested local inference, built document summarizers with retrieval and compared prompts across model versions.",
  },
  {
    period: "2022 – 2025",
    role: "Competitive debater",
    org: "National tournaments, Philippines",
  },
  {
    period: "2022 – 2025",
    role: "Math team captain, class valedictorian",
    org: "PAREF Southridge School",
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
