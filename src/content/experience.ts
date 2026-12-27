/** The home page introduces the role. Experience shows the work behind it. */
export const experience = [
  {
    id: "pcx",
    org: "PC Express",
    role: "Junior Software Engineer (Intern)",
    period: "Oct 2026 – Present",
    image: "/work/roles/pc-express.webp",
    summary:
      "I designed and built the new PC Express website on my own, including its Shopify theme and personalization engines. I also developed a marketing automation platform and local AI applications for teams across the company.",
    note: "I was the only developer on the new PC Express website. I designed the interface and built the Shopify theme in Liquid and JavaScript, from mobile navigation and product search to comparisons, the PC builder and the cart.",
    highlights: [
      [
        {
          id: "pcx-personalization",
          title: "Personalization engines",
          text: "I wrote the recommendation engines for the storefront and marketing emails. While shoppers compare graphics cards, they see alternatives within budget. Once they add a card to the cart, the suggestions shift to complementary parts like power supplies.",
        },
        {
          id: "pcx-marketing",
          title: "Marketing automation",
          text: "I built a platform for email and browser notifications. The marketing team can group shoppers by interest, run A/B tests and track which campaigns lead to orders. I also automated follow-ups so cart reminders stop after checkout.",
        },
      ],
      [
        {
          id: "pcx-ai",
          title: "Local AI applications",
          text: "I set up models on company hardware with Ollama. One application uses retrieval-augmented generation (RAG) to answer questions from internal documents. Others draft sales reports and review campaign photos, leaving staff in charge of the final feedback.",
        },
        {
          id: "pcx-reporting",
          title: "Sales and inventory",
          text: "I wrote accounting file parsers and built dashboards with FastAPI and PostgreSQL for sales, inventory and warranty claims. The import checks each branch and date so a missing report doesn’t count as a day with zero sales.",
        },
        {
          id: "pcx-operations",
          title: "Tools for staff",
          text: "My scheduler turns marketing spreadsheets into a shared calendar that staff can edit offline. I also prototyped a customer support inbox and combined product management and kiosk reporting in a Windows pilot.",
        },
      ],
    ],
  },
  {
    id: "nvidia",
    org: "NVIDIA Philippines",
    role: "Campus Ambassador",
    period: "Oct 2026 – Present",
    image: "/work/roles/nvidia.svg",
    summary:
      "I build local AI demos for different GeForce RTX GPUs and teach students and developers how to run them on their own PCs.",
    note: "I build and present AI applications that run locally on GeForce RTX GPUs. For each workshop, I adapt the demo to the hardware and the people in the room.",
    details: [
      {
        title: "Adapting a demo to the GPU",
        text: "I check how much video memory the GPU has, then choose a model that fits and can handle the task I’m demonstrating.",
      },
      {
        title: "Teaching beginners and developers",
        text: "For a first-time user, I walk through setup and run the first example with them. With developers, I open the code and show where the model fits into the application.",
      },
    ],
  },
];
