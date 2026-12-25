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
    intro:
      "I didn’t take first place in these, but each one shaped how I work.",
  },
  {
    id: "school",
    title: "Scholarships and school",
    intro: "My academic record, from high school to UP Manila.",
  },
  {
    id: "training",
    title: "Training",
    intro: "Certified courses I’ve finished outside my degree.",
  },
] as const;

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
    result: "Track 3 entry",
    org: "Team Snowfall",
    year: "2026",
    tier: "B",
    group: "competitions",
    project: "glycoswarm-ai",
    summary:
      "I led an international team working across several time zones. We built GlycoSwarm AI, where four agents each check a different diabetes-related risk in the same lab report. I designed it so that if one agent goes down, the others still finish. I plan for failure like this in most of what I build, including eGovMed’s sample mode and Khanpanion’s saved exams.",
  },
  {
    n: "04",
    slug: "kaspersky-ctf",
    title: "Kaspersky International CTF 2026",
    result: "42nd in Asia & Oceania",
    org: "Team Bisaya Hackers",
    year: "2026",
    tier: "B",
    group: "competitions",
    summary:
      "Clarence Pagaduan and I were invited to represent UP Manila and the Philippines. We spent 24 hours on security challenges against teams that included working professionals and finished with 1,263 points. It was my first international CTF. I learn fastest when the people around me know more than I do.",
  },
  {
    n: "05",
    slug: "competitive-debate",
    title: "Competitive Debate",
    result: "Quarterfinalist, Ateneo Peace Debate",
    org: "National tournaments",
    year: "2022 – 2025",
    tier: "B",
    group: "competitions",
    summary:
      "I spent three years on the national circuit, including NASH DC, PSDC, the UP Diliman Debates, XSDC and ASDC. Debate taught me to defend a decision, take hard questions and change my explanation when it isn’t landing. I rely on that every time I present software to judges or a room of students.",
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
      "A full day of shadow coding, which means solving algorithm problems in Notepad with no compiler, internet or AI help. I had to trace every line in my head because I couldn’t run any of it. That practice still helps when I’m reading code I can’t run yet.",
  },
  {
    n: "07",
    slug: "philippine-statistics-quiz",
    title: "Philippine Statistics Quiz",
    result: "5th Place, NCR",
    org: "Philippine Statistics Authority",
    year: "2025",
    tier: "B",
    group: "competitions",
    summary:
      "I placed fifth in the National Capital Region. I use the same subject now to check whether a model’s score means anything. It’s why I report 0.843 for the Knee MRI Reader instead of the 0.997 it scored on its own training data.",
  },
  {
    n: "08",
    slug: "olymphysics-ncr",
    title: "Olymphysics NCR",
    result: "Top 5 Finalist",
    org: "National Capital Region",
    year: "2025",
    tier: "B",
    group: "competitions",
    summary:
      "A physics olympiad for schools in Metro Manila. I got to use that physics again when I wrote the slipper throws in Tumbang Preso.",
  },
  {
    n: "09",
    slug: "university-scholar",
    title: "University Scholar",
    result: "GWA 1.0375",
    org: "University of the Philippines Manila",
    year: "2025 – Present",
    tier: "B",
    group: "school",
    summary:
      "An academic honor at UP, where 1.0 is the highest possible grade. I’ve kept my cumulative GWA at 1.0375 while building projects and entering competitions.",
  },
  {
    n: "10",
    slug: "dost-scholar",
    title: "DOST Undergraduate Scholarship",
    result: "Scholar",
    org: "Department of Science and Technology",
    year: "2025 – Present",
    tier: "B",
    group: "school",
    summary:
      "A Philippine government scholarship for science and engineering students. It supports my computer science degree at UP Manila.",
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
      "I captained the math team, ran tutoring sessions and helped classmates prepare for competitions. Finding where a classmate got stuck is the same problem Khanpanion works on.",
  },
  {
    n: "13",
    slug: "amd-ai-academy",
    title: "AMD AI Academy",
    result: "6 courses completed",
    org: "Certificates of completion",
    year: "July 2026",
    tier: "B",
    group: "training",
    summary:
      "Courses on running AI models on AMD hardware. I use the parts on agents, prompting and quantization when I work with local models.",
    courses: [
      "AI on AMD",
      "Introduction to AI on AMD AI PC",
      "Hugging Face on AMD",
      "Introduction to AI Agents",
      "Introduction to Prompting",
      "Introduction to Quantization",
    ],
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
      "I led the team, built the learning engine and presented Khanpanion to the judges. We won the ₱200,000 grand prize.",
  },
];

export function achievementBySlug(slug: string): Achievement | undefined {
  return achievements.find((a) => a.slug === slug);
}

/** Tier A only. These are the ones with their own routes. */
export const achievementPages = achievements.filter((a) => a.tier === "A");
