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
      "I develop local AI applications for healthcare and business across a range of GeForce RTX GPUs. I present my work in live talks, hands-on workshops for students and code walkthroughs for developers.",
    note: "I build local AI applications for healthcare and business. In my talks and workshops, I use the software I write to show people what they can run on their own PCs.",
    highlights: [
      [
        {
          id: "nvidia-rtx",
          title: "Building for different RTX GPUs",
          text: "I start with the task and the video memory available on the GeForce RTX GPU. I choose a model that fits, connect it to the application’s interface and test the workflow on that hardware.",
        },
        {
          id: "nvidia-talks",
          title: "Presenting to students and developers",
          text: "In a talk, I show how the application handles a specific task from start to finish. In student workshops, I guide people through their first local setup. With developers, I open the code and explain how I’d adapt the same app to a GPU with less memory.",
        },
      ],
    ],
  },
];
