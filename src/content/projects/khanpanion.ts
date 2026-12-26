import projectRoles from "../project-roles.json";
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
    src: "/work/khanpanion/desk.webp",
    alt: "Khanpanion’s study setup with three goals beside an illustrated fractions notebook.",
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
      value: projectRoles["khanpanion"],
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
      heading: "Choosing the next question",
      blocks: [
        {
          kind: "p",
          text: "I wrote the routing rules in TypeScript. Each topic has a sequence of smaller skills. If a student finds the right factors but reverses the signs of the roots, the engine checks whether they can set one factor to zero.",
        },
        {
          kind: "p",
          text: "The same answer history produces the same next step. That makes it possible to test the sequence from an initial mistake through a lesson and back to independent practice.",
        },
      ],
    },
    {
      n: "02",
      heading: "Saving a timed exam",
      blocks: [
        {
          kind: "p",
          text: "The browser saves each answer immediately. It also saves elapsed time every eight seconds and whenever the page is hidden. A student can finish after the deadline and see how far over time they went.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Practice",
              value: "Current question, feedback and lesson progress",
            },
            {
              key: "Mock exam",
              value: "Answers, active time and the current question",
            },
            {
              key: "Study plan",
              value: "Editable weekly sessions with calendar export",
            },
            {
              key: "Learning record",
              value:
                "Assisted attempts, independent answers and self-reported recall",
            },
          ],
        },
      ],
    },
    {
      n: "03",
      heading: "Generating and checking answers",
      blocks: [
        {
          kind: "p",
          text: "Shared modules generate questions and check answers across practice sessions and mock exams. Automated tests recalculate math and science answers and check that a previously shown question can’t count as a fresh attempt.",
        },
      ],
    },
    {
      n: "04",
      heading: "What stays on the device",
      blocks: [
        {
          kind: "p",
          text: "I published the study app as a static Next.js site. Students can start without an account. The browser stores their progress, and optional study groups use a separate backend. Loading the site and watching Khan Academy lessons requires a connection.",
        },
      ],
    },
  ],
};
