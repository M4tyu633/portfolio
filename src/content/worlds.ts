// Source: eGovMed backend services and the July 12 GlycoSwarm source archive.
// Implementation explanations, never live clinical results.
export const patientStages = [
  {
    name: "Sign in",
    service: "eGovPH SSO",
    sees: "The patient signs in with an eGovPH account and their profile fills in automatically.",
    decision:
      "eGovPH handles the login. Without its live credentials, the production app won’t start, so a sample identity can’t stand in for a real one.",
    failure: "Missing live credentials",
    outcome: "The app refuses to start and names the missing service.",
    path: "config/env.js",
  },
  {
    name: "Triage",
    service: "eGov AI",
    sees: "They describe symptoms in English, Tagalog or Taglish and receive a suggested department and urgency level.",
    decision:
      "A language model reads the description. A separate set of rules sets the minimum urgency, and the model can only raise it.",
    failure: "Model underrates an emergency",
    outcome: "The rules keep the higher urgency level.",
    path: "integrations/egovAi.js",
  },
  {
    name: "Verify",
    service: "Face Liveness + eVerify",
    sees: "With the patient’s consent, the app checks for a live person and matches their details with the national ID system.",
    decision:
      "Each session belongs to one patient, works once and expires after ten minutes. Redis claims it in a single step, so two requests can’t both use it.",
    failure: "Someone replays a session",
    outcome: "The first request succeeds and the second is rejected.",
    path: "services/identityService.js",
  },
  {
    name: "Book",
    service: "eGovChain",
    sees: "The patient picks a time. Each medical record gets a digital fingerprint that reveals any later change.",
    decision:
      "The blockchain stores the fingerprint, record type and time. Names and clinical details stay off it.",
    failure: "The blockchain can’t be reached",
    outcome: "The record shows as unverified until a check succeeds.",
    path: "integrations/egovChain.js",
  },
  {
    name: "Queue",
    service: "eMessage",
    sees: "The app issues a queue number and sends a confirmation by SMS.",
    decision:
      "The booking doesn’t depend on the text message. If the SMS fails, the app logs the problem and keeps the appointment.",
    failure: "SMS delivery fails",
    outcome: "The appointment stays booked and the failure is logged.",
    path: "services/appointmentService.js",
  },
  {
    name: "Pay",
    service: "eGovPay + eReport",
    sees: "The patient reviews the bill with estimated benefits, pays online and can file a report about the visit.",
    decision:
      "Anyone could send a fake payment notice, so the app never relies on one. It asks the payment gateway for the real status.",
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
    responsibility:
      "Checks filtration and albumin values for early signs of kidney stress.",
  },
  {
    name: "Retinal",
    id: "retinal",
    colour: "var(--gs-retinal)",
    inputs: ["Systolic BP", "Years with diabetes"],
    fields: ["systolic_bp", "years_with_diabetes"],
    responsibility:
      "Estimates retinal risk from blood pressure and years with diabetes. It doesn’t read eye images.",
  },
  {
    name: "Neuropathy",
    id: "neuropathy",
    colour: "var(--gs-neuro)",
    inputs: ["Years with diabetes", "HbA1c"],
    fields: ["years_with_diabetes", "a1c_percent"],
    responsibility:
      "Estimates nerve risk from HbA1c and years with diabetes. A single survey visit can’t show how glucose changes from day to day.",
  },
  {
    name: "Cardiovascular",
    id: "cardiovascular",
    colour: "var(--gs-cardio)",
    inputs: ["LDL", "HDL", "Triglycerides"],
    fields: ["ldl_mg_dl", "hdl_mg_dl", "triglycerides_mg_dl"],
    responsibility:
      "Checks the cholesterol and triglyceride values for cardiovascular risk.",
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
    did: "I built the whole game.",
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
      src: "/work/glycoswarm/home.webp",
      alt: "The GlycoSwarm evidence graph: one sample feeding four parallel specialists into a synthesis stage.",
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
      src: "/work/chip8/debugger.webp",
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
      src: "/work/knee-mri/station.webp",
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
      src: "/work/heart/station.webp",
      alt: "CardioSense showing real UCI inputs, signed Logistic Regression contributions and the locally computed model probability.",
      fit: "contain",
    },
  },
];
