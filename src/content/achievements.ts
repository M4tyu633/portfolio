import projectRoles from "./project-roles.json";
import type { Achievement } from "./types";

/* ===========================================================================
 * RECEIPTS
 *
 * ⚠ Only what the repository and his own records confirm. Nothing here is
 * Updated results come from Matthew, most recently October 17, 2026. The AMD entry is
 * listed with the placement it actually has, which is none.
 *
 * Tier A results have their own page and lead the Awards page as photo cards.
 * Tier B results are listed below them in the order of `awardGroups`, with
 * the full text always visible.
 * ======================================================================== */

/** Sections of the Awards page below the three wins, in reading order. */
export const awardGroups = [
  {
    id: "competitions",
    title: "Other competitions",
  },
  {
    id: "school",
    title: "Academic honors",
  },
  {
    id: "training",
    title: "Training",
  },
] as const;

export const achievements: Achievement[] = [
  {
    n: "01",
    slug: "gear-up-ncr",
    title: "Gear Up NCR Esports Game Dev Challenge",
    result: "Grand Champion",
    org: "Gear Up NCR",
    year: "2026",
    tier: "A",
    project: "tumbang-preso",
    summary:
      "I led development of the four-player game selected to represent NCR at the national finals.",
    lede: "Lead developer and presenter of the NCR entry for the national finals.",
    facts: [
      { label: "Event", value: "Gear Up NCR Esports Game Dev Challenge" },
      { label: "Dates", value: "6 to 8 August 2026" },
      { label: "My role", value: projectRoles["tumbang-preso"] },
      {
        label: "Result",
        value: "Grand Champion, representing NCR at Nationals",
      },
      { label: "Next", value: "National finals, General Santos City" },
    ],
    sections: [
      {
        n: "01",
        heading: "The setup",
        blocks: [
          {
            kind: "p",
            text: "I had five days to build the competition version of Tumbang Preso. The judges scored both the game and the pitch.",
          },
          {
            kind: "p",
            text: "As lead developer, I worked on the gameplay, levels, interface, sound, bots, physics and multiplayer networking. I also prepared the presentation and answered the judges' questions. The game combines custom work with licensed asset kits, as recorded in the original project.",
          },
          {
            kind: "figures",
            items: [
              { value: "5", label: "Days, empty project to shipped build" },
              { value: "4", label: "Players, networked" },
            ],
          },
        ],
      },
      {
        n: "02",
        heading: "Presenting the game",
        breath: true,
        blocks: [
          {
            kind: "p",
            text: "I presented the four-player game at Gear Up NCR.",
          },
          {
            kind: "p",
            text: "The game was also shown at Intel Gamer Days and UP Manila.",
          },
        ],
      },
      {
        n: "03",
        heading: "The result, and what it changed",
        blocks: [
          {
            kind: "p",
            text: "Grand Champion. The game now represents the National Capital Region at the national finals in General Santos City. DOST and several partner companies are backing the entry from here and are connecting the team with industry professionals.",
          },
          {
            kind: "p",
            text: "What changed afterwards is that it stopped being a five-day build. The regional winner was a Godot project; the version going to nationals is a rewrite, because the thing that wins a three-day competition and the thing that survives being played every day are not the same artefact.",
          },
        ],
      },
    ],
  },
  {
    n: "02",
    slug: "egov-hackathon",
    title: "eGov Hackathon PH",
    result: "Grand Champion",
    org: "UP Manila",
    year: "2026",
    tier: "A",
    project: "egovmed",
    summary:
      "I connected eight government services and demonstrated the patient workflow live.",
    lede: "Grand Champion.",
    facts: [
      { label: "Event", value: "eGov Hackathon PH 2026" },
      {
        label: "My role",
        value: projectRoles.egovmed,
      },
      { label: "Result", value: "Grand Champion" },
      { label: "Pilot target", value: "Philippine General Hospital" },
    ],
    sections: [
      {
        n: "01",
        heading: "What was built",
        blocks: [
          {
            kind: "p",
            text: "eGovMed: one login, one record and one payment in front of a Philippine public hospital visit. A patient signs in with an eGovPH account, describes symptoms in English, Tagalog or Taglish, gets a specialty and an urgency level back, confirms identity with consent, books, receives a queue number, and pays through the unified government gateway with statutory discounts already applied.",
          },
          {
            kind: "p",
            text: "The claim being made is narrow and I kept it narrow in the room: assessment happens **before** the queue rather than inside it. That is what makes a line shorter. Another screen for joining one does not.",
          },
        ],
      },
      {
        n: "02",
        heading: "What I owned",
        blocks: [
          {
            kind: "p",
            text: "Full-stack across the React front end and the Node/Express services behind it, and all eight government API integrations: eGovPH SSO, eGov AI, National ID eVerify, Face Liveness, eMessage, eGovChain, eGovPay and eReport.",
          },
          {
            kind: "p",
            text: "Every adapter got a mock path and a live path, switched per service by an environment variable, so the product runs with no credentials at all and a sandbox going down cannot take a demo with it. That decision is the reason the live demo in front of the judges was not a risk.",
          },
          {
            kind: "p",
            text: "I delivered the pitch and the live product demo to the judging panel.",
          },
        ],
      },
      {
        n: "03",
        heading: "The result",
        blocks: [
          {
            kind: "figures",
            items: [
              { value: "Grand", label: "Champion" },
              { value: "8", label: "Government APIs integrated" },
            ],
          },
          {
            kind: "p",
            text: "eGovMed won Grand Champion at eGov Hackathon PH 2026.",
          },
        ],
      },
    ],
  },
  {
    n: "03",
    slug: "amd-developer-hackathon",
    title: "AMD Developer Hackathon ACT II",
    result: "Track 3 entry",
    org: "GlycoSwarm AI",
    year: "2026",
    tier: "B",
    group: "competitions",
    project: "glycoswarm-ai",
    summary:
      "I led the team behind a prototype that can return partial results if an AI service goes offline.",
  },
  {
    n: "04",
    slug: "kaspersky-ctf",
    title: "Kaspersky International CTF",
    result: "42nd in Asia & Oceania",
    org: "UP Manila",
    year: "2026",
    tier: "B",
    group: "competitions",
    summary:
      "Represented UP Manila and the Philippines in a 24-hour cybersecurity competition. Scored 1,263 points.",
  },
  {
    n: "05",
    slug: "competitive-debate",
    title: "Competitive debate",
    result: "Quarterfinalist, Ateneo Peace Debate",
    org: "National tournaments",
    year: "2022 – 2025",
    tier: "B",
    group: "competitions",
    summary:
      "I competed on the national circuit for three years, including the UP Diliman Debates, NASH DC and PSDC.",
  },
  {
    n: "06",
    slug: "uplb-code-wars",
    title: "UPLB Code Wars",
    result: "Competitor",
    org: "UP Los Baños",
    year: "2025",
    tier: "B",
    group: "competitions",
    summary:
      "I solved programming problems in Notepad. Without a compiler, I had to trace each solution by hand.",
  },
  {
    n: "07",
    slug: "philippine-statistics-quiz",
    title: "Philippine Statistics Quiz",
    result: "5th place, NCR",
    org: "Philippine Statistics Authority",
    year: "2025",
    tier: "B",
    group: "competitions",
  },
  {
    n: "08",
    slug: "olymphysics-ncr",
    title: "Olymphysics NCR",
    result: "Top 5 finalist",
    org: "National Capital Region",
    year: "2025",
    tier: "B",
    group: "competitions",
  },
  {
    n: "09",
    slug: "university-scholar",
    title: "University Scholar",
    result: "Cumulative GWA of 1.0375",
    org: "University of the Philippines Manila",
    year: "2025 – Present",
    tier: "B",
    group: "school",
    summary: "At UP, 1.0 is the highest possible grade.",
  },
  {
    n: "10",
    slug: "dost-scholar",
    title: "Department of Science and Technology",
    result: "DOST Undergraduate Scholar",
    org: "UP Manila",
    year: "2025 – Present",
    tier: "B",
    group: "school",
  },
  {
    n: "11",
    slug: "paref-southridge",
    title: "PAREF Southridge School",
    result: "Class Valedictorian",
    org: "Gold Medalist and Math Team Captain",
    year: "2025",
    tier: "B",
    group: "school",
    summary:
      "I ran math tutoring sessions and helped classmates prepare for competitions.",
  },
  {
    n: "13",
    slug: "amd-ai-academy",
    title: "AMD AI Academy",
    result: "Full program completed",
    org: "AMD",
    year: "2026",
    tier: "B",
    group: "training",
    summary: "Studied how to build and run AI applications on AMD hardware.",
  },
  {
    n: "12",
    slug: "khan-academy-education-impact",
    title: "Khan Academy Education Impact Challenge",
    result: "Grand Champion",
    org: "Enactus Philippines · ₱200,000 grand prize",
    year: "2026",
    tier: "A",
    project: "khanpanion",
    summary:
      "My team won ₱200,000 for a study app that helps students work out why they missed a question.",
  },
];

export function achievementBySlug(slug: string): Achievement | undefined {
  return achievements.find((a) => a.slug === slug);
}

/** Tier A only. These are the ones with their own routes. */
export const achievementPages = achievements.filter((a) => a.tier === "A");
