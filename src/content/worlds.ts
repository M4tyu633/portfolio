// Source: eGovMed backend services and the July 12 GlycoSwarm source archive.
// Implementation explanations, never live clinical results.
export const patientStages = [
  {
    name: "Sign in",
    service: "eGovPH SSO",
    sees: "The patient signs in with eGovPH. Their profile fills in automatically.",
    decision:
      "The live service and the sample login use separate configurations. The app checks which one is active before it accepts a sign-in.",
    failure: "Missing live credentials",
    outcome: "The app refuses to start and names the missing service.",
    path: "config/env.js",
  },
  {
    name: "Triage",
    service: "eGov AI",
    sees: "The patient describes symptoms in English, Tagalog or Taglish. The app suggests a department and an urgency level.",
    decision:
      "A rules check sets a floor for urgency. The language model can raise the priority but can’t lower it past that floor.",
    failure: "Model underrates an emergency",
    outcome: "The rules keep the higher urgency level.",
    path: "integrations/egovAi.js",
  },
  {
    name: "Verify",
    service: "Face Liveness + eVerify",
    sees: "With the patient’s consent, the app checks liveness and verifies their identity.",
    decision:
      "A verification session expires after ten minutes. A single Redis operation claims it so two requests can’t use it at once.",
    failure: "Someone replays a session",
    outcome: "The first request succeeds and the second is rejected.",
    path: "services/identityService.js",
  },
  {
    name: "Book",
    service: "eGovChain",
    sees: "The patient picks an appointment time. A digital fingerprint lets the app check for changes to the record.",
    decision:
      "The chain stores a fingerprint, record type and timestamp. Names and clinical details stay off the chain.",
    failure: "The blockchain can’t be reached",
    outcome: "The record shows as unverified until a check succeeds.",
    path: "integrations/egovChain.js",
  },
  {
    name: "Queue",
    service: "eMessage",
    sees: "The patient gets a queue number and an SMS confirmation.",
    decision:
      "The appointment is saved before the app asks eMessage to send the text.",
    failure: "SMS delivery fails",
    outcome: "The appointment stays booked and the failure is logged.",
    path: "services/appointmentService.js",
  },
  {
    name: "Pay",
    service: "eGovPay + eReport",
    sees: "The patient can review the bill, pay online and submit feedback about the visit.",
    decision:
      "The server checks payment status with the gateway before it marks the bill paid.",
    failure: "A fake payment notice arrives",
    outcome: "The server answers 202 and saves nothing. The bill stays unpaid.",
    path: "routes/payments.routes.js",
  },
];
export const specialistContracts = [
  {
    name: "Renal",
    id: "renal",
    colour: "var(--gs-renal)",
    inputs: ["eGFR", "UACR", "Creatinine"],
    fields: ["egfr", "uacr_mg_g", "creatinine_mg_dl"],
    responsibility: "Uses kidney filtration, albumin and creatinine values.",
  },
  {
    name: "Retinal",
    id: "retinal",
    colour: "var(--gs-retinal)",
    inputs: ["Systolic BP", "Years with diabetes"],
    fields: ["systolic_bp", "years_with_diabetes"],
    responsibility:
      "Uses blood pressure and time since diagnosis. This agent receives no eye images.",
  },
  {
    name: "Neuropathy",
    id: "neuropathy",
    colour: "var(--gs-neuro)",
    inputs: ["Years with diabetes", "HbA1c"],
    fields: ["years_with_diabetes", "a1c_percent"],
    responsibility: "Uses HbA1c and time since diagnosis.",
  },
  {
    name: "Cardiovascular",
    id: "cardiovascular",
    colour: "var(--gs-cardio)",
    inputs: ["LDL", "HDL", "Triglycerides"],
    fields: ["ldl_mg_dl", "hdl_mg_dl", "triglycerides_mg_dl"],
    responsibility: "Uses cholesterol and triglyceride values.",
  },
];
/* ---------------------------------------------------------------------------
 * THE OPENING INDEX.
 *
 * Four entries, and every one of them answers the three questions a stranger
 * has in the first fifteen seconds, in this order: what is it, what did HE do,
 * and did it go anywhere. `did` is the load-bearing field — it is the only
 * place on the homepage where ownership is stated in the first person, and it
 * is why a visitor does not have to open six pages to work out which of these
 * he actually built.
 *
 * `action` is deliberately not "View project" four times. The verb belongs to
 * the work: you enter a build, you follow a patient, you trace a specialist,
 * you boot a machine.
 * ------------------------------------------------------------------------ */
export type Entrance = {
  n: string;
  title: string;
  /** One engineering line. Not a tagline. */
  line: string;
  /** What Matthew personally did. Shown at full size, never as a badge. */
  did: string;
  /** The outcome, or the measurement that stands in for one. */
  result: string;
  href: string;
  action: string;
  world: string;
  display: "daruma" | "franklin" | "plex" | "mono";
  /** ⚠ THE FULL-BLEED IMAGE FOR THE COVER, WHEN `media` CANNOT BE ONE.
   *
   * `media` is the project's identifying picture and two of them are portrait
   * phone screenshots meant to be shown whole. The cover runs edge to edge, so
   * cover-cropping a tall UI screenshot to a landscape screen produced a grey
   * wall with a few illegible words in it, which is exactly what it looks like.
   * When a project's own picture cannot carry a full screen, it names a
   * landscape one here and keeps `media` for everywhere else. */
  cover?: string;
  /** ⚠ `contain` for an interface. Five of these six projects identify
   *  themselves by their screen, and a screen cropped to fill a landscape
   *  frame shows a random corner of itself: a grey panel, half a chart, three
   *  words of a label. Contained, the whole interface is visible and the
   *  project is recognisable in one glance, which is the only job the cover
   *  image has. Photographs stay `cover`. */
  coverFit?: "cover" | "contain";
  media:
    | { kind: "video"; src: string; poster: string; alt: string }
    | { kind: "image"; src: string; alt: string; fit?: "cover" | "contain" };
};

export const entrances: Entrance[] = [
  {
    n: "01",
    title: "Tumbang Preso",
    line: "A four-player online game of the Filipino street game, built from an empty project to a competition build in five days.",
    did: "I led development of the game.",
    result: "Grand Champion · Gear Up NCR 2026",
    href: "/work/tumbang-preso",
    action: "Enter the build",
    world: "tumbang",
    display: "daruma",
    media: {
      kind: "video",
      src: "/work/tumbang/match.mp4",
      poster: "/work/tumbang/match-poster.webp",
      alt: "A round of Tumbang Preso in the shipped Godot build: the scoreboard, the timer, and the tin can standing in the road.",
    },
  },
  {
    n: "02",
    title: "eGovMed",
    line: "A hospital app that carries one patient through eight separate government services in a single visit.",
    did: "Full-stack development, service adapters and patient workflows.",
    result: "Grand Champion · eGov Hackathon PH",
    href: "/work/egovmed",
    action: "Follow the patient",
    world: "egov",
    display: "franklin",
    /* The product, whole. It is the thing that is recognisably eGovMed. */
    coverFit: "contain",
    media: {
      kind: "image",
      src: "/work/egovmed/home.webp",
      alt: "The signed-in eGovMed home screen on a phone.",
      fit: "contain",
    },
  },
  {
    n: "03",
    title: "GlycoSwarm AI",
    line: "An AI prototype where four specialist agents inspect different diabetes risks at the same time, then combine what they found.",
    did: "Lead developer. I designed the graph.",
    result: "AMD Developer Hackathon · Track 3",
    href: "/work/glycoswarm-ai",
    action: "Trace a specialist",
    world: "glyco",
    display: "plex",
    coverFit: "contain",
    media: {
      kind: "image",
      src: "/work/glycoswarm/case-view.webp",
      alt: "GlycoSwarm shows the lab measurements for a sample case and the four specialist results.",
      fit: "contain",
    },
  },
  {
    n: "04",
    title: "CHIP-8",
    line: "An emulator for a 1970s virtual computer, written from scratch in C++, with a debugger that shows the machine executing.",
    did: "Core, debugger, web build, six ROMs.",
    result: "106 assertions · runs in this browser",
    href: "/work/chip-8-emulator",
    action: "Boot the machine",
    world: "chip8",
    display: "mono",
    coverFit: "contain",
    media: {
      kind: "image",
      src: "/work/chip8/inspector.webp",
      alt: "The CHIP-8 visual debugger: framebuffer, registers, disassembly and memory.",
    },
  },
  /* ⚠ 05 AND 06 BELONG HERE. The homepage grew from four project worlds to six,
   * and this list did not follow, so the opening announced four projects and
   * then scrolled past two more that a reader had been given no reason to
   * expect. The index at the foot of the opening is the page's table of
   * contents; if a world is on the page it has a row here.
   *
   * ⚠ AND THE RESULTS BELOW ARE THE MEASURED ONES, NOT THE FLATTERING ONES.
   * Knee reports the strict out-of-fold macro AUC, which is the honest number;
   * 0.997 is the in-sample score and it does not go in a headline. CardioSense
   * reports the holdout AUC of the RESEARCH comparison, and the browser
   * instrument runs the exported Logistic Regression, which is a different
   * thing again. Neither distinction may be blurred to make a line shorter. */
  {
    n: "05",
    title: "Knee MRI Reader",
    line: "A model that scores twelve knee findings from an MRI study, and a browser viewer to read the scans beside its scores.",
    did: "The whole chain, from raw DICOM to the browser.",
    result: "0.843 macro AUC · strict out-of-fold",
    href: "/work/knee-mri-reader",
    action: "Open the reading station",
    world: "reading",
    display: "plex",
    coverFit: "contain",
    media: {
      kind: "image",
      src: "/work/knee-mri/viewer.webp",
      alt: "The Knee MRI reading station: a large sagittal preview, series navigation, and held-out scores beside the radiologist's annotations.",
      fit: "contain",
    },
  },
  {
    n: "06",
    title: "CardioSense",
    line: "A heart-risk model you can take apart: change one measurement and watch exactly how much it moved the score.",
    did: "Data preparation, model comparison, and the browser instrument.",
    result: "0.919 holdout AUC · research comparison",
    href: "/work/heart-disease-prediction",
    action: "Explore the risk instrument",
    world: "cardio",
    display: "plex",
    coverFit: "contain",
    media: {
      kind: "image",
      src: "/work/heart/simulator.webp",
      alt: "CardioSense showing real UCI inputs, signed Logistic Regression contributions and the locally computed model probability.",
      fit: "contain",
    },
  },
];
