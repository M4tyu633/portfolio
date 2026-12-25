import type { LabEntry } from "./types";

/* /about and /lab: the two index-level pages whose content is not a project or
 * a result. */

export const about = {
  paragraphs: [
    "I was class valedictorian and math team captain at PAREF Southridge. At UP Manila, I’m part of Google Developer Group and UP Socomsci.",
    "At PC Express, a lot of my work starts with a spreadsheet. I ask the people using it which mistakes take the longest to find. One question I’ve worked on is whether a branch sold nothing or its report never arrived.",
  ],
  portrait: {
    src: "/images/profile.jpg",
    alt: "Matthew Labrador.",
  },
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
