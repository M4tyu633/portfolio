export const experience = [
  {
    id: "pcx",
    org: "PC Express",
    role: "Junior Software Engineer (Intern)",
    period: "Oct 2026 – present",
    image: "/work/roles/pc-express.webp",
    note: "I build software for accounting, marketing and store operations. I also work on the PC Express website in Shopify.",
    details: [
      {
        title: "Accounting and sales reports",
        text: "I write parsers for accounting data and built a dashboard that checks sales reports by branch and date. A missing report and a day with zero sales can look identical in a spreadsheet. The import flags the gap for review before it can change a store’s ranking.",
      },
      {
        title: "Social media scheduling",
        text: "I built a shared calendar that imports the team’s spreadsheet and finds posting slots by category. Each month has its own rules, so planning January doesn’t change the December schedule. The app also handles edits made while someone is offline.",
      },
      {
        title: "Local AI and document search",
        text: "I set up models on company hardware and use retrieval-augmented generation (RAG) to answer questions from internal documents. For a store review tool, I used Ollama to check campaign photos and draft feedback. A reviewer decides what to send.",
      },
      {
        title: "Storefront and recommendations",
        text: "I work on mobile navigation, search filters and the PC builder in Shopify. I also prototyped a recommendation system that takes a shopper’s budget and cart into account, skipping products they already added or can’t buy.",
      },
    ],
  },
  {
    id: "nvidia",
    org: "NVIDIA Philippines",
    role: "Campus Ambassador",
    period: "Oct 2026 – present",
    image: "/work/roles/nvidia.svg",
    note: "I build AI demos on GeForce RTX 5090 GPUs. In campus talks and workshops, I show students how to run models on their own hardware.",
    details: [],
  },
];
