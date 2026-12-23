import type { Achievement } from "./types";

/* ===========================================================================
 * RECEIPTS
 *
 * ⚠ Only what the repository and his own records confirm. Nothing here is
 * Updated results come from Matthew, most recently October 17, 2026. The AMD entry is
 * listed with the placement it actually has, which is none.
 *
 * Three tiers, chosen by how much real material exists:
 *   A  its own page, because the result on its own does not say what happened
 *   B  expands in place inside the archive
 *   C  a row, and nothing more
 * ======================================================================== */

export const receipts = {
  title: "Awards",
  standfirst: "Competition results, scholarships and the projects behind them.",
};

export const achievements: Achievement[] = [
  {
    n: "01",
    slug: "gear-up-ncr",
    title: "Gear Up NCR Esports Game Dev Challenge",
    result: "Grand Champion",
    org: "Team BH Studios",
    year: "2026",
    tier: "A",
    project: "tumbang-preso",
    summary:
      "I was the sole developer of Tumbang Preso for BH Studios. The game was selected to represent NCR at the national finals.",
    lede: "We waded in through knee-deep floodwater on the first morning. On the third, the game was going to nationals.",
    facts: [
      { label: "Event", value: "Gear Up NCR Esports Game Dev Challenge" },
      { label: "Dates", value: "6 to 8 August 2026" },
      { label: "Team", value: "BH Studios" },
      { label: "My role", value: "Lead developer, built the game solo" },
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
            text: "A regional game development challenge, three days on site, judged on the build and on the pitch. BH Studios entered as a team: Paul Andrei Recio, Clarence Pagaduan, Harry Gomez, Hans Xavier Lao and me.",
          },
          {
            kind: "p",
            text: "I developed the game end to end: gameplay, level assembly, interface, sound integration, bots, physics and multiplayer networking. I also prepared the presentation and answered the judges' questions. The game combines custom work with licensed asset kits, as recorded in the original project.",
          },
          {
            kind: "figures",
            items: [
              { value: "5", label: "Days, empty project to shipped build" },
              { value: "4", label: "Players, networked" },
              { value: "1", label: "Developer" },
            ],
          },
        ],
      },
      {
        n: "02",
        heading: "The typhoon",
        breath: true,
        blocks: [
          {
            kind: "p",
            text: "The competition ran in the middle of a typhoon. We waded in through knee-deep floodwater every morning, shoes soaked, laptops held up over the water.",
          },
          {
            kind: "p",
            text: "Nobody on the team ever raised missing a day as an option, which is not nothing when the water is at your knees at 7am.",
          },
          {
            kind: "p",
            text: "I built the game alone. I did not get through those three days alone.",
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
    org: "Team Bisaya Hackers",
    year: "2026",
    tier: "A",
    project: "egovmed",
    summary:
      "I worked across the full stack, integrated eight government services and gave the live demo to the judges.",
    lede: "Grand Champion.",
    facts: [
      { label: "Event", value: "eGov Hackathon PH 2026" },
      { label: "Team", value: "BH Studios, UP Manila" },
      {
        label: "My role",
        value: "Full-stack development · API integrations · patient workflows",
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
    result: "Entrant, Track 3",
    org: "Team Snowfall",
    context: "Online international hackathon. We entered Track 3, Unicorn.",
    year: "2026",
    tier: "B",
    project: "glycoswarm-ai",
    summary:
      "I led an international team building GlycoSwarm AI, a research prototype that sends lab values to four specialist agents. It ran on an AMD MI300X, with a hosted model as backup.",
  },
  {
    n: "04",
    slug: "kaspersky-ctf",
    title: "Kaspersky International CTF 2026",
    result: "42nd in Asia & Oceania",
    org: "Team BHackers · 1,263 points",
    context: "An international cybersecurity competition.",
    year: "2026",
    tier: "B",
    summary:
      "This was my first international capture-the-flag competition. Clarence Pagaduan and I were invited to represent UP Manila and the Philippines, and we spent 24 hours working through challenges against teams that included security professionals.",
  },
  {
    n: "05",
    slug: "dost-scholar",
    title: "DOST Undergraduate Scholarship",
    result: "Scholar",
    org: "Department of Science and Technology",
    context:
      "A Philippine government scholarship for science and engineering students.",
    year: "2025 – Present",
    tier: "C",
  },
  {
    n: "06",
    slug: "university-scholar",
    title: "University Scholar",
    result: "GWA 1.0375",
    org: "University of the Philippines Manila",
    context:
      "An academic honor at UP, where 1.0 is the highest possible grade.",
    year: "2025 – Present",
    tier: "C",
  },
  {
    n: "07",
    slug: "olymphysics-ncr",
    title: "Olymphysics NCR",
    result: "Top 5 Finalist",
    org: "National Capital Region",
    context: "A physics olympiad for schools in Metro Manila.",
    year: "2025",
    tier: "C",
  },
  {
    n: "08",
    slug: "philippine-statistics-quiz",
    title: "Philippine Statistics Quiz",
    result: "5th Place",
    org: "National Capital Region",
    context:
      "A statistics competition run by the Philippine Statistics Authority.",
    year: "2025",
    tier: "C",
  },
  {
    n: "09",
    slug: "uplb-code-wars",
    title: "UPLB Code Wars",
    result: "Competitor",
    org: "Shadow-coding competition",
    context: "A competitive programming event hosted by UP Los Baños.",
    year: "2025",
    tier: "C",
  },
  {
    n: "10",
    slug: "paref-southridge",
    title: "PAREF Southridge School",
    result: "Valedictorian",
    org: "Gold Medalist · Math Team Captain",
    year: "2025",
    tier: "B",
    summary:
      "I graduated as class valedictorian and gold medalist. I also captained the math team, ran tutoring sessions and helped classmates prepare for local competitions.",
  },
  {
    n: "11",
    slug: "competitive-debate",
    title: "Competitive Debate",
    result: "Quarterfinalist, Ateneo Peace Debate",
    org: "National tournaments",
    year: "2022 – 2025",
    tier: "B",
    summary:
      "I spent three years on the national circuit, including NASH DC, PSDC, the UP Diliman Debates, XSDC and ASDC, and reached the quarterfinals of the Ateneo Peace Debate. It’s still the best training I’ve had for explaining a technical system to someone who wasn’t there when I built it.",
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
      "I led the team, built the learning engine, worked on the interface and presented Khanpanion to the judges.",
  },
];

export function achievementBySlug(slug: string): Achievement | undefined {
  return achievements.find((a) => a.slug === slug);
}

/** Tier A only. These are the ones with their own routes. */
export const achievementPages = achievements.filter((a) => a.tier === "A");
