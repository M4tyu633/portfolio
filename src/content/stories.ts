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
      body: "A student can factor a quadratic correctly and still write down the wrong roots. I mapped the smaller skills behind each topic so Khanpanion can find the step that went wrong. Follow this example from the first mistake to a new problem.",
      image: "/work/khanpanion/practice-1.webp",
      width: 1850,
      height: 1156,
      alt: "A practice session with the prerequisite route beside the question.",
    },
    {
      title: "What counts as progress?",
      body: "Getting an answer right after a hint says less than getting it right alone, so I record the two separately. After a lesson, a student has to solve two new problems without help before the app counts the skill as learned.",
      image: "/work/khanpanion/lesson.jpg",
      width: 1265,
      height: 712,
      alt: "Equivalent fractions lesson and follow-up practice.",
    },
    {
      title: "Picking up where you left off",
      body: "Students can start without creating an account. Answers save on their device as they work. If they pause a mock exam, it reopens at the same question and the timer leaves out the break.",
      image: "/work/khanpanion/study-view.webp",
      width: 1250,
      height: 835,
      alt: "Khanpanion dashboard with study options and the activity calendar.",
    },
    {
      title: "Grand Champion",
      body: "I led the team, built the learning engine, worked on the interface and presented Khanpanion at the Khan Academy Education Impact Challenge 2026. Our team won the ₱200,000 grand prize.",
      image: "/work/khanpanion/award-stage.webp",
      width: 1600,
      height: 1200,
      alt: "Khanpanion on stage at the Khan Academy Education Impact Challenge.",
    },
  ],
  "chip-8-emulator": [
    {
      title: "Take it one instruction at a time",
      body: "Start Brix and move the paddle with A and D. Press Space to pause, H to open the machine state and N to run a single instruction. You can watch one opcode change a register.",
      image: "/work/chip8/game-view.webp",
      width: 1178,
      height: 844,
      alt: "A paused Brix game with ROM controls.",
    },
    {
      title: "Checking the interpreter",
      body: "I wrote 106 assertions for the interpreter, concentrating on the cases that are easy to get wrong. I also wrote six ROMs in CHIP-8 assembly to run on it. The debugger shows memory, registers and the current instruction beside the screen.",
      image: "/work/chip8/machine-view.webp",
      width: 1178,
      height: 1056,
      alt: "A paused program in the CHIP-8 inspector.",
    },
  ],
  "glycoswarm-ai": [
    {
      title: "Where each result comes from",
      body: "I designed the LangGraph workflow and contributed to the FastAPI backend and Next.js interface. Each specialist receives only the lab values it needs, so you can trace a score back to the inputs behind it.",
      image: "/work/glycoswarm/specialists.webp",
      width: 1989,
      height: 1109,
      alt: "GlycoSwarm explorer showing a sample patient’s lab values beside the four specialist results.",
    },
  ],
  "knee-mri-reader": [
    {
      title: "Getting the views in order",
      body: "Hospitals name and order their scans differently. I used the orientation data stored in each DICOM file to sort the images by anatomical plane, so the model reads the same six types of view in the same order across 4,407 studies.",
      image: "/work/knee-mri/reading-room.webp",
      width: 1426,
      height: 990,
      alt: "Knee MRI study with series navigator and findings.",
    },
    {
      title: "How I evaluated the model",
      body: "Only 58 of the studies came with expert labels. I scored the model on those, using predictions from models that hadn’t trained on them, and measured a macro AUC of 0.843 across the 12 findings. An AUC of 0.5 is chance and 1.0 is a perfect ranking.",
      image: "/work/knee-mri/results-view.webp",
      width: 1250,
      height: 1161,
      alt: "Per-finding AUC chart and the strict out-of-fold evaluation.",
    },
  ],
  "heart-disease-prediction": [
    {
      title: "Following one prediction",
      body: "Choose a patient record and change a value, such as maximum heart rate. The chart shows how far each input pushes the score up or down. Once you edit a record, the app labels it as hypothetical. The calculation runs in your browser.",
      image: "/work/heart/term-view.webp",
      width: 1148,
      height: 766,
      alt: "CardioSense chart showing how much each input raises or lowers the score.",
    },
    {
      title: "Choosing what to put in the browser",
      body: "The random forest and logistic regression both reached a holdout AUC of 0.919. I put logistic regression in the browser because its score breaks down into one contribution per input, which makes every prediction possible to explain.",
      image: "/work/heart/comparison-view.webp",
      width: 1150,
      height: 498,
      alt: "Table of holdout and cross-validation scores for the three models.",
    },
  ],
};
