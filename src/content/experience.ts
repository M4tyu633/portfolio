/** Short introductions for Home and distinct examples for Experience. */
export const experience = [
  {
    id: "pcx",
    org: "PC Express",
    role: "Junior Software Engineer (Intern)",
    period: "Oct 2026 – Present",
    image: "/work/roles/pc-express.webp",
    summary:
      "I build tools for teams across PC Express. I also design and code parts of the Shopify storefront, including the PC builder.",
    note: "I work with teams across PC Express to cut down on manual tasks. My tools handle routine checks so staff can spend their time on the cases that need a decision.",
    details: [
      {
        title: "Accounting and sales reports",
        text: "I wrote parsers for accounting files and added checks for each store and date. A missing report can look like a day with no sales. The dashboard keeps the two separate when it ranks branches.",
      },
      {
        title: "Local AI for staff",
        text: "I use Ollama and retrieval-augmented generation (RAG) to let staff search internal documents on company hardware. A separate tool reviews campaign photos and drafts feedback. Staff edit the draft and decide what to send.",
      },
      {
        title: "Storefront design and development",
        text: "I design and implement mobile navigation, search filters and the PC builder in Shopify. My recommendation prototype checks the shopper’s budget and skips products already in the cart or unavailable to buy.",
      },
      {
        title: "Social media scheduling",
        text: "I built a calendar that reads the marketing team’s spreadsheet and finds open slots by category. Staff can edit offline. Each month has its own rules, so planning January leaves December’s schedule intact.",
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
