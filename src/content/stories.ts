export const stories: Record<
  string,
  {
    title: string;
    body: string;
    image: string;
    width: number;
    height: number;
    alt: string;
  }[]
> = {
  khanpanion: [
    {
      title: "Why did the student miss it?",
      body: "A student can factor a quadratic correctly and still get the roots wrong. I built a map of the smaller skills behind each question. Step through a mistake to see how Khanpanion finds the missing skill and gives the student another try.",
      image: "/work/khanpanion/practice-1.webp",
      width: 1850,
      height: 1156,
      alt: "A practice session with the prerequisite route beside the question.",
    },
    {
      title: "What counts as progress?",
      body: "An answer after a hint tells us something different from an answer on the first try. I track them separately. After a lesson, the student needs to solve two fresh problems without help before the app marks that skill as learned.",
      image: "/work/khanpanion/lesson.jpg",
      width: 1265,
      height: 712,
      alt: "Equivalent fractions lesson and follow-up practice.",
    },
    {
      title: "Picking up where you left off",
      body: "I built the Next.js app so students can practice without creating an account. Answers save on their device as they go. If they pause a mock exam, they return to the same question and the timer excludes the break.",
      image: "/work/khanpanion/study-view.webp",
      width: 1250,
      height: 835,
      alt: "Khanpanion dashboard with study options and the activity calendar.",
    },
    {
      title: "Grand Champion",
      body: "I led the team, built the learning engine and designed the interface. When I presented Khanpanion at the 2026 Khan Academy Education Impact Challenge, our team won the ₱200,000 grand prize.",
      image: "/work/khanpanion/award-stage.webp",
      width: 1600,
      height: 1200,
      alt: "Khanpanion on stage at the Khan Academy Education Impact Challenge.",
    },
  ],
  "chip-8-emulator": [
    {
      title: "Take it one instruction at a time",
      body: "While Brix is running, use A and D to move the paddle. Press Space to pause, H to show the machine state and N to advance one instruction.",
      image: "/work/chip8/game-view.webp",
      width: 1178,
      height: 844,
      alt: "A paused Brix game with ROM controls.",
    },
    {
      title: "Checking the interpreter",
      body: "I wrote 106 assertions for the interpreter and six ROMs to exercise the system. The debugger shows memory, register values and the current instruction beside the screen.",
      image: "/work/chip8/machine-view.webp",
      width: 1178,
      height: 1056,
      alt: "A paused program in the CHIP-8 inspector.",
    },
  ],
  "glycoswarm-ai": [
    {
      title: "Where each result comes from",
      body: "I built the agent workflow in LangGraph, the API in FastAPI and the interface in Next.js. Each specialist receives only the fields it needs. A final step brings their findings together.",
      image: "/work/glycoswarm/specialists.webp",
      width: 1989,
      height: 1109,
      alt: "3D explorer showing the four specialist outputs and input values.",
    },
  ],
  "knee-mri-reader": [
    {
      title: "Getting the views in order",
      body: "I used DICOM orientation data to sort scans by anatomical plane. That made it possible to combine different sequences in the same order across 4,407 studies.",
      image: "/work/knee-mri/reading-room.webp",
      width: 1426,
      height: 990,
      alt: "Knee MRI study with series navigator and findings.",
    },
    {
      title: "How I evaluated the model",
      body: "Each study was scored by a model that had not trained on it. The strict out-of-fold macro AUC was 0.843 across 12 findings. The viewer is a research demonstration.",
      image: "/work/knee-mri/results-view.webp",
      width: 1250,
      height: 1161,
      alt: "Per-finding AUC chart and the strict out-of-fold evaluation.",
    },
  ],
  "heart-disease-prediction": [
    {
      title: "Following one prediction",
      body: "I built a view that shows how each input moves the prediction. Edit a value and the app marks the result as a hypothetical case. All calculations run locally in the browser.",
      image: "/work/heart/term-view.webp",
      width: 1148,
      height: 766,
      alt: "CardioSense chart of contributions to the model score.",
    },
    {
      title: "Choosing what to put in the browser",
      body: "I used logistic regression for the interactive view because it lets me show the contribution of each input. The research comparison also includes a random forest and gradient boosting.",
      image: "/work/heart/comparison-view.webp",
      width: 1150,
      height: 498,
      alt: "Holdout and cross-validation scores for the three models.",
    },
  ],
};
