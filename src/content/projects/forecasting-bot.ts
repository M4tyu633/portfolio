import type { Project } from "../types";

// A dated public result, independent of the contest's private forecasting system.
export const contest = {
  name: "The Forecasters Challenge",
  rank: "Ranked #1 in back-to-back months",
  pool: "₱50,000 monthly prize pool",
  count: "3,880",
  date: "December 26, 2026",
  period: "Nov–Dec 2026",
  href: "https://theforecasterschallenge.com/",
};

export const forecastingBot: Project = {
  n: "08",
  slug: "forecasting-bot",
  title: "Forecasting Bot",
  category: "Sports analytics",
  year: "2026",
  world: "index",
  display: "mono",
  oneLiner:
    "I ranked #1 in back-to-back months in The Forecasters Challenge, an NBA forecasting competition with a ₱50,000 monthly prize pool.",
  did: "I built software that estimates the probability of ten outcomes per NBA game.",
  outcome: contest.rank,
  media: {
    src: "/work/forecasting-bot/basketball.svg",
    alt: "An orange basketball with navy seams.",
  },
  facts: [
    { label: "Competition", value: contest.name },
    { label: "Result", value: contest.rank },
    { label: "Forecasts", value: contest.count },
  ],
  lede: "I combined statistical modeling and software engineering to make thousands of NBA forecasts.",
  sections: [],
  built: ["Statistical modeling", "Data analysis", "Software engineering"],
};
