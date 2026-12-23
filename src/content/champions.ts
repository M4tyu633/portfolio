export const champions = [
  {
    slug: "khanpanion",
    event: "khan-academy-education-impact",
    name: "Khanpanion",
    title: "Khan Academy Education Impact Challenge",
    photo: "/work/khanpanion/award-cheque.webp",
    alt: "The Khanpanion team holding the ₱200,000 prize check.",
  },
  {
    slug: "egovmed",
    event: "egov-hackathon",
    name: "eGovMed",
    title: "eGov Hackathon PH",
    photo: "/work/egovmed/team.webp",
    alt: "The eGovMed team with their medals at the hackathon.",
  },
  {
    slug: "tumbang-preso",
    event: "gear-up-ncr",
    name: "Tumbang Preso",
    title: "Gear Up NCR Esports Game Dev Challenge",
    photo: "/work/tumbang/team-stage.webp",
    alt: "BH Studios on stage at Gear Up NCR.",
  },
] as const;

export const championFor = (slug: string) =>
  champions.find((win) => win.slug === slug);
