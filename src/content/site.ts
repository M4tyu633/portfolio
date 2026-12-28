/* Identity, contact, navigation, metadata. Everything true of the whole site
 * rather than of one project. */

export const site = {
  name: "Matthew Labrador",
  url: "https://matthewlabrador.vercel.app",
  title: "Matthew Labrador · Software Engineer in Manila",
  titleTemplate: "%s · Matthew Labrador",
  description:
    "Software engineering intern at PC Express and NVIDIA Campus Ambassador. Matthew led and presented three Grand Champion projects in education, health care and game development.",
  locale: "en_PH",
};

/** The three-part metadata line that closes every page. */
export const stamp = ["Matthew Labrador", "Manila", "Computer Science"];

export const contact = {
  email: "matthewtlabrador@gmail.com",
  location: "Manila, Philippines",
  linkedin: "https://www.linkedin.com/in/m4tyuuu1/",
  facebook: "https://www.facebook.com/matthewtlabrador",
  resume: "/Matthew_Labrador_Resume.pdf",
  heading: "Contact",
  body: "Email me about software engineering roles, a project or a speaking invitation.",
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
  shortBody: "Eight software projects with interactive engineering examples.",
};

/* One row per technology, and the row's whole content is where it was used. A
 * capability with no work under it does not appear. */
export const technicalIndex: {
  name: string;
  where: string;
  experienceId?: string;
  slugs: string[];
  category:
    | "Web development"
    | "AI and data"
    | "Backend and deployment"
    | "Games and emulation";
}[] = [
  {
    name: "Next.js · React · TypeScript",
    where: "Khanpanion, the MRI viewer, CardioSense and this portfolio",
    category: "Web development",
    slugs: ["khanpanion", "knee-mri-reader", "heart-disease-prediction"],
  },
  {
    name: "Python",
    where: "Model training, data analysis and the GlycoSwarm API",
    category: "AI and data",
    slugs: [],
  },
  {
    name: "Shopify · Liquid · JavaScript",
    where:
      "The full PC Express storefront, from the Shopify theme to personalized product recommendations",
    experienceId: "pcx",
    category: "Web development",
    slugs: [],
  },
  {
    name: "FastAPI · PostgreSQL",
    where:
      "Sales imports, inventory tracking and warranty reviews at PC Express",
    experienceId: "pcx-reporting",
    category: "Backend and deployment",
    slugs: [],
  },
  {
    name: "TypeScript · Node.js · PostgreSQL",
    where:
      "Audience segmentation, A/B testing and automated campaigns at PC Express",
    experienceId: "pcx-marketing",
    category: "Backend and deployment",
    slugs: [],
  },
  {
    name: "Node.js · Express · Redis",
    where: "eGovMed’s API and single-use identity checks",
    category: "Backend and deployment",
    slugs: ["egovmed"],
  },
  {
    name: "GeForce RTX · Local inference",
    where:
      "Local AI applications for healthcare and business that I develop and present as an NVIDIA Campus Ambassador",
    experienceId: "nvidia-rtx",
    category: "AI and data",
    slugs: [],
  },
  {
    name: "Ollama · local models",
    where:
      "Document search, report drafting and campaign photo reviews at PC Express",
    experienceId: "pcx-ai",
    category: "AI and data",
    slugs: [],
  },
  {
    name: "LangGraph",
    where: "Coordinating GlycoSwarm’s four agents",
    category: "AI and data",
    slugs: ["glycoswarm-ai"],
  },
  {
    name: "PyTorch · ONNX",
    where: "Training Knee MRI Reader and running the exported model",
    category: "AI and data",
    slugs: ["knee-mri-reader"],
  },
  {
    name: "scikit-learn · pandas",
    where: "Comparing CardioSense models and preparing MRI labels",
    category: "AI and data",
    slugs: ["heart-disease-prediction", "knee-mri-reader"],
  },
  {
    name: "C++ · Raylib · WebAssembly",
    where: "CHIP-8 interpreter, debugger and browser build",
    category: "Games and emulation",
    slugs: ["chip-8-emulator"],
  },
  {
    name: "Godot 4 · GDScript",
    where: "Slipper physics, character controls and bots in Tumbang Preso",
    category: "Games and emulation",
    slugs: ["tumbang-preso"],
  },
  {
    name: "ENet multiplayer",
    where: "Match discovery on local networks and dedicated servers",
    category: "Games and emulation",
    slugs: ["tumbang-preso"],
  },
  {
    name: "Blender",
    where: "Game assets for Tumbang Preso",
    category: "Games and emulation",
    slugs: ["tumbang-preso"],
  },
  {
    name: "Linux · Vercel",
    where: "Dedicated game servers and web deployments",
    category: "Backend and deployment",
    slugs: [],
  },
];

export const certifications = [
  "CS50 Introduction to Computer Science",
  "AI Prompt Engineering",
  "Python",
  "C",
];
