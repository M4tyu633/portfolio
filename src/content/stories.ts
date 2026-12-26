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
      title: "Right factors, wrong signs",
      body: "A student can factor a quadratic correctly and still get both roots wrong. I wrote a check for that exact mistake. Step through the screens to see how the app isolates it.",
      image: "/work/khanpanion/practice-1.webp",
      width: 1850,
      height: 1156,
      alt: "A practice session with the prerequisite route beside the question.",
    },
    {
      title: "A lesson for the missing skill",
      body: "I mapped the skills each topic depends on and linked them to Khan Academy lessons. A student can review a single step and go straight back to practice.",
      image: "/work/khanpanion/lesson.jpg",
      width: 1265,
      height: 712,
      alt: "Equivalent fractions lesson and follow-up practice.",
    },
    {
      title: "Resuming a mock exam",
      body: "The app saves answers on the student’s device. If they take a break, the exam reopens at the same question and the timer counts only time spent working.",
      image: "/work/khanpanion/learning-home.webp",
      width: 1904,
      height: 1526,
      alt: "Khanpanion dashboard with study options and the activity calendar.",
    },
    {
      title: "Khanpanion on stage",
      body: "I presented Khanpanion at the Enactus Philippines National Competition and Innovation Summit. Our proposal included guided sessions for schools.",
      image: "/work/khanpanion/award-stage.webp",
      width: 1600,
      height: 1200,
      alt: "Khanpanion on stage at the Khan Academy Education Impact Challenge.",
    },
  ],
  "chip-8-emulator": [
    {
      title: "From a game to a single instruction",
      body: "I wrote six programs in CHIP-8 assembly. Pause a game of Brix and step through the instructions to see which register moves the paddle.",
      image: "/work/chip8/cartridges.webp",
      width: 1960,
      height: 1294,
      alt: "A paused Brix game with ROM controls.",
    },
    {
      title: "A debugger you can read at full speed",
      body: "The code listing jumped on 110 of 139 frames in an early test. I changed how it follows the program. In a 15-second run of Brix, the new listing moved just three times.",
      image: "/work/chip8/inspector.webp",
      width: 1960,
      height: 1294,
      alt: "A paused program in the CHIP-8 inspector.",
    },
  ],
  "glycoswarm-ai": [
    {
      title: "A score you can trace",
      body: "I defined which measurements each specialist receives and what it sends back. The interface lets you follow a result back to the values used to calculate it.",
      image: "/work/glycoswarm/atlas.webp",
      width: 2016,
      height: 1145,
      alt: "GlycoSwarm explorer showing a sample patient’s lab values beside the four specialist results.",
    },
  ],
  "knee-mri-reader": [
    {
      title: "Six views in a fixed order",
      body: "The same view can have a different name on another scanner. I sorted each study into six consistent views so I could compare the same anatomy across scans.",
      image: "/work/knee-mri/viewer.webp",
      width: 2016,
      height: 1281,
      alt: "Knee MRI study with series navigator and findings.",
    },
    {
      title: "What the score measures",
      body: "Only 58 studies had expert labels. For each one, I used predictions from models that had never trained on that study. The average AUC across 12 findings was 0.843.",
      image: "/work/knee-mri/validation.webp",
      width: 2016,
      height: 1627,
      alt: "Per-finding AUC chart and the strict out-of-fold evaluation.",
    },
  ],
  "heart-disease-prediction": [
    {
      title: "Where a prediction comes from",
      body: "I made each bar a link to the input behind it. Change the value and the browser recalculates the score, marks the edit as hypothetical and shows how far it moved.",
      image: "/work/heart/simulator.webp",
      width: 1994,
      height: 1277,
      alt: "CardioSense chart showing how much each input raises or lowers the score.",
    },
    {
      title: "Why logistic regression?",
      body: "The random forest had a test AUC of 0.9193. Logistic regression came within 0.0002 of it, and its coefficients let me show how much each input contributed.",
      image: "/work/heart/roc.webp",
      width: 1994,
      height: 823,
      alt: "ROC curves and evaluation scores for the three models.",
    },
  ],
};
