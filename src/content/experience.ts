/** `summary` opens the role on the homepage. `note` introduces it on /experience. */
export const experience = [
  {
    id: "pcx",
    org: "PC Express",
    role: "Junior Software Engineer (Intern)",
    period: "Oct 2026 – Present",
    image: "/work/roles/pc-express.webp",
    summary:
      "I build internal tools for teams across PC Express, from accounting parsers and sales dashboards to local AI that helps staff search documents and review store campaigns. I also design and build parts of the Shopify storefront.",
    note: "I build software for teams across PC Express. Most of it takes on repetitive steps such as cleaning up files, checking reports and drafting feedback, so people can handle more work and keep their attention on the decisions. They review and approve what the tools produce.",
    details: [
      {
        title: "Reporting and data tools",
        text: "I write parsers for accounting files and build dashboards for sales and product teams. A missing sales report and a day with zero sales can look identical in a spreadsheet, so I added checks that flag missing reports before they affect a branch’s ranking.",
      },
      {
        title: "Local AI and document search",
        text: "I run language models on company hardware with Ollama and use retrieval-augmented generation (RAG) so staff can search internal documents without a cloud service. I also built a tool that reviews campaign materials and store photos, then drafts feedback for employees to edit and approve.",
      },
      {
        title: "UI design and front-end development",
        text: "I design and build parts of our Shopify storefront, including mobile navigation, search filters and the PC builder. I’ve also prototyped product recommendations that account for a shopper’s budget and what’s already in the cart.",
      },
      {
        title: "Scheduling and coordination",
        text: "I built a shared social media calendar that imports the team’s spreadsheets and finds open slots by category. People can edit it offline and plan next month’s posts without changing this month’s schedule.",
      },
    ],
  },
  {
    id: "nvidia",
    org: "NVIDIA Philippines",
    role: "Campus Ambassador",
    period: "Oct 2026 – Present",
    image: "/work/roles/nvidia.svg",
    summary:
      "I develop local AI applications for a range of GeForce RTX GPUs and demonstrate them through talks and workshops tailored to each audience.",
    note: "I develop local AI applications for different GeForce RTX GPUs and show people what they can do with them. Some audiences have never run a model on their own PC. Others want to know how the application was built. I plan each talk, workshop or demo around the people in the room.",
    details: [
      {
        title: "Developing for different GPUs",
        text: "An application that runs comfortably on one GPU may not fit on another. I choose a model that suits the card, adapt the application around it and show what that hardware can realistically do.",
      },
      {
        title: "Talks, workshops and live demos",
        text: "I start with a task the audience recognizes. Newcomers see what they can run on their own PC, and developers get a closer look at how the application works.",
      },
    ],
  },
];
