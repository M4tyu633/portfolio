import type { Project } from "../types";

export const khanpanion: Project = {
  n: "07",
  slug: "khanpanion",
  title: "Khanpanion",
  category: "Education / Learning systems",
  year: "2026",
  world: "khan",
  display: "plex",
  oneLiner:
    "A study app that traces a wrong answer to the skill a student missed. Grand Champion, Khan Academy Education Impact Challenge 2026.",
  did: "Developer and team lead · Learning engine, application architecture and interface.",
  outcome: "Grand Champion · Khan Academy Education Impact Challenge 2026",
  media: {
    src: "/work/khanpanion/explore.jpg",
    alt: "Khanpanion Explore: an interactive ratio problem beside a list of ideas, with the study navigation and Khan Academy link, captured from the live site.",
    fit: "contain",
  },
  award:
    "Grand Champion · Khan Academy Education Impact Challenge 2026 · ₱200,000",
  built: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  related: ["khan-academy-education-impact"],
  links: { demo: "https://khanpanion.vercel.app" },
  linkLabels: { demo: "Try Khanpanion" },
  facts: [
    {
      label: "My role",
      value: "Developer · team lead · application architecture",
    },
    { label: "Result", value: "Grand Champion, KEIC 2026 · ₱200,000 prize" },
    { label: "Stack", value: "Next.js · React · TypeScript" },
    {
      label: "Learning engine",
      value: "Deterministic prerequisite routing and fresh question generation",
    },
    {
      label: "Persistence",
      value: "Device-local progress and resumable practice",
    },
    {
      label: "Delivery",
      value: "Static export on Vercel · no account required",
    },
  ],
  lede: "I led the team and built Khanpanion’s learning engine in TypeScript. When a student misses a college entrance exam question, the app checks earlier skills, recommends a Khan Academy lesson and tests the same idea with fresh questions. Progress stays on the student’s device.",
  sections: [
    {
      n: "01",
      heading: "How the app chooses the next lesson",
      blocks: [
        {
          kind: "lead",
          text: "The routing engine, called BACKTRACK in the app, turns a wrong answer into a specific next step.",
        },
        {
          kind: "p",
          text: "Each topic is a short path of skills. To solve a quadratic, a student has to find the factors, set each one to zero and then write the solutions. If the final answer contains the right factors with the wrong signs, the engine checks the zero step first. It explains that step if the student needs it, then returns to a new version of the original problem.",
        },
        {
          kind: "p",
          text: "I wrote the routing as deterministic TypeScript, with no language model involved while a student is working. The same answers always lead to the same path, so I can test the rules and explain why the app chose a lesson.",
        },
        {
          kind: "decision",
          situation: "A student answers correctly after seeing a hint.",
          constraint:
            "The answer could have come from the hint. Repeating a problem the student has already seen wouldn’t settle the question.",
          decision:
            "Record assisted attempts separately, generate new problems and require two unassisted answers before the skill counts as learned.",
        },
      ],
    },
    {
      n: "02",
      heading: "Saving progress on the device",
      blocks: [
        {
          kind: "p",
          text: "Answers save immediately. During a mock exam, the elapsed time also saves every eight seconds and whenever the page is hidden, so an accidentally closed tab costs very little. Pauses and section breaks don’t count. A student who runs out of time can keep answering, and the results show how far over they went.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Practice session",
              value:
                "The current phase: check, feedback, lesson, pause or return.",
            },
            {
              key: "Mock exam",
              value:
                "Saved answers, current question, active time and whether the answer key is visible.",
            },
            {
              key: "Study plan",
              value:
                "A weekly calendar built from the student’s goal and routine, with editable sessions and .ics export.",
            },
            {
              key: "Learning record",
              value:
                "Independent answers, assisted answers, opened lessons and self-reported recall, each stored separately.",
            },
          ],
        },
      ],
    },
    {
      n: "03",
      heading: "Keeping the app simple to deliver",
      blocks: [
        {
          kind: "p",
          text: "Khanpanion combines topic review, generated practice, timed mock exams, recall cards and first-year college preparation, with lessons matched to Khan Academy’s Philippine curriculum. Question generation and answer checking live in their own modules, so every screen follows the same rules.",
        },
        {
          kind: "p",
          text: "The study app is a static Next.js export on Vercel. It needs no account, and learning records stay on the student’s device. Loading the site and watching Khan Academy lessons still takes an internet connection. Optional study groups run on a separate backend.",
        },
        {
          kind: "p",
          text: "Automated tests recompute the generated math and science answers, follow the routing from phase to phase and confirm that a question the student has already seen doesn’t count as a new one. Browser tests cover phone and desktop screens.",
        },
      ],
    },
    {
      n: "04",
      heading: "The school program we proposed",
      blocks: [
        {
          kind: "p",
          text: "Our competition entry also included a plan for schools, with facilitator-led sessions, Khan Academy classes and an evaluation of whether students improve. I won’t claim learning gains until that evaluation is done.",
        },
      ],
    },
  ],
};
