/** Short introductions for Home and distinct examples for Experience. */
export const experience = [
  {
    id: "pcx",
    org: "PC Express",
    role: "Junior Software Engineer (Intern)",
    period: "Oct 2026 – Present",
    image: "/work/roles/pc-express.webp",
    summary:
      "I build tools for accounting, marketing and store operations. On the customer side, I design and code parts of the Shopify storefront, including the PC builder.",
    note: "I build tools for staff across PC Express. The software handles repetitive checks, like finding gaps in a sales report, so people can spend their time on exceptions that need a decision.",
    details: [
      {
        title: "Accounting and sales reports",
        text: "I wrote parsers for accounting files and built a dashboard that checks each branch and date during import. If a report is missing, staff can review the gap before the dashboard ranks the stores.",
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
      "I build AI applications that run on GeForce RTX GPUs and teach students and developers how to run models on their own machines.",
    note: "I develop local AI applications and demonstrate them at talks and workshops. The hardware varies, so I adapt each demo to the GeForce RTX GPU it will run on.",
    details: [
      {
        title: "Adapting a demo to the GPU",
        text: "I start with the task and the memory available on the card. That sets a practical limit on model size and shapes what I can show running locally.",
      },
      {
        title: "Presenting to different audiences",
        text: "For a first-time user, I walk through setup and run the first example with them. With developers, I open the code and show where the model fits into the application.",
      },
    ],
  },
];
