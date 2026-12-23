/* Identity, contact, navigation, metadata. Everything true of the whole site
 * rather than of one project. */

export const site = {
  name: "Matthew Labrador",
  url: "https://matthewlabrador.vercel.app",
  title: "Matthew Labrador · Software Engineer in Manila",
  titleTemplate: "%s · Matthew Labrador",
  description:
    "Software engineering intern at PC Express, NVIDIA Campus Ambassador and computer science student at UP Manila. Projects in education, health care, games and machine learning.",
  locale: "en_PH",
};

/** The three-part metadata line that closes every page. */
export const stamp = ["Matthew Labrador", "Manila", "Computer Science"];

export const contact = {
  email: "matthewtlabrador@gmail.com",
  location: "Manila, Philippines",
  github: "https://github.com/M4tyu633",
  linkedin: "https://www.linkedin.com/in/m4tyuuu1/",
  facebook: "https://www.facebook.com/matthewtlabrador",
  resume: "/Matthew_Labrador_Resume.pdf",
  heading: "Contact",
  body: "Email me about software engineering roles, research or a project you’d like to work on together.",
};

/* A bare `mailto:` silently does nothing on a machine with no mail client
 * configured, which is most people on a laptop. Gmail's compose window opens in
 * any browser; the footer prints the address itself for everyone else. */
export const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  contact.email,
)}`;
export const emailHref = `mailto:${contact.email}`;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Awards", href: "/awards" },
];

/* The opening. */
export const opening = {
  statement: "Matthew Labrador",
  body: "I’m a software engineering intern at PC Express and an NVIDIA Campus Ambassador.",
  shortBody:
    "Games, AI, civic software and systems experiments. Explore the problems, the decisions, and the results.",
};

/* One row per technology, and the row's whole content is where it was used. A
 * capability with no work under it does not appear. */
export const technicalIndex: {
  name: string;
  where: string;
  slugs: string[];
}[] = [
  {
    name: "Next.js · React · TypeScript",
    where: "Khanpanion, the Knee MRI and CardioSense viewers and this site",
    slugs: ["khanpanion", "knee-mri-reader", "heart-disease-prediction"],
  },
  {
    name: "Python",
    where: "Data processing, model training and the GlycoSwarm backend",
    slugs: [],
  },
  {
    name: "Shopify · Liquid · JavaScript",
    where:
      "PC Express storefront navigation, search filters and the PC builder",
    slugs: [],
  },
  {
    name: "FastAPI · PostgreSQL",
    where: "Data imports and dashboards at PC Express",
    slugs: [],
  },
  {
    name: "Node.js · Express · Redis",
    where: "eGovMed’s API, service adapters and single-use identity sessions",
    slugs: ["egovmed"],
  },
  {
    name: "Ollama · local models",
    where:
      "Document search at PC Express and Gemma 4 on an AMD MI300X for GlycoSwarm",
    slugs: ["glycoswarm-ai"],
  },
  {
    name: "LangGraph",
    where: "GlycoSwarm’s four parallel agents and synthesis step",
    slugs: ["glycoswarm-ai"],
  },
  {
    name: "PyTorch · ONNX",
    where: "Knee MRI Reader, from training to serverless inference",
    slugs: ["knee-mri-reader"],
  },
  {
    name: "scikit-learn · pandas",
    where: "CardioSense model comparison and Knee MRI label processing",
    slugs: ["heart-disease-prediction", "knee-mri-reader"],
  },
  {
    name: "C++ · Raylib · WebAssembly",
    where: "CHIP-8 interpreter, debugger and browser build",
    slugs: ["chip-8-emulator"],
  },
  {
    name: "Godot 4 · GDScript",
    where: "Tumbang Preso, from an empty project to the competition build",
    slugs: ["tumbang-preso"],
  },
  {
    name: "ENet multiplayer",
    where: "Four-player matches, LAN discovery and dedicated lobbies",
    slugs: ["tumbang-preso"],
  },
  {
    name: "Blender",
    where: "Game assets for Tumbang Preso",
    slugs: ["tumbang-preso"],
  },
  {
    name: "Linux · Vercel",
    where: "Dedicated game servers and web deployments",
    slugs: [],
  },
];

export const certifications = [
  "AMD Multiagent Systems Deployment",
  "CS50 Introduction to Computer Science",
  "AI Prompt Engineering",
  "Python",
  "C",
];
