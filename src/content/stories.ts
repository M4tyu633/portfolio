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
      title: "A missed minus sign",
      body: "For (x + 3)(x + 4) = 0, it’s easy to spot 3 and 4 and miss the signs. If a student picks those numbers, Khanpanion asks them to solve x + 3 = 0 on its own.",
      image: "/work/khanpanion/practice-1.webp",
      width: 1850,
      height: 1156,
      alt: "A practice session with the prerequisite route beside the question.",
    },
    {
      title: "Reviewing fractions",
      body: "I linked each prerequisite to a Khan Academy lesson. Someone stuck on equivalent fractions can review that one skill and return to the problem.",
      image: "/work/khanpanion/lesson.jpg",
      width: 1265,
      height: 712,
      alt: "Equivalent fractions lesson and follow-up practice.",
    },
    {
      title: "An exam you can pause",
      body: "The browser saves each answer as the student works. When they return, the timer picks up at the same question without counting the break.",
      image: "/work/khanpanion/learning-home.webp",
      width: 1904,
      height: 1526,
      alt: "Khanpanion dashboard with study options and the activity calendar.",
    },
    {
      title: "The competition pitch",
      body: "I pitched Khanpanion at the Enactus Philippines National Competition and Innovation Summit. Our team won the ₱200,000 grand prize.",
      image: "/work/khanpanion/award-stage.webp",
      width: 1600,
      height: 1200,
      alt: "Khanpanion on stage at the Khan Academy Education Impact Challenge.",
    },
  ],
  "chip-8-emulator": [
    {
      title: "Inside Brix",
      body: "Pause Brix and open the debugger. Step through the code with N to see which register moves the paddle.",
      image: "/work/chip8/cartridges.webp",
      width: 1960,
      height: 1294,
      alt: "A paused Brix game with ROM controls.",
    },
    {
      title: "Keeping the code still",
      body: "My first debugger scrolled on 110 of 139 frames. I changed it to stay near the instructions that run most often. In a 15-second test of Brix, it scrolled three times.",
      image: "/work/chip8/inspector.webp",
      width: 1960,
      height: 1294,
      alt: "A paused program in the CHIP-8 inspector.",
    },
  ],
  "glycoswarm-ai": [
    {
      title: "From lab value to result",
      body: "I built the API that sends each agent the measurements it needs. In this sample, the cardiovascular agent uses three values from the lipid panel. Switch to Renal to see how the inputs change.",
      image: "/work/glycoswarm/case-view.webp",
      width: 2680,
      height: 1232,
      alt: "Sample 02 in GlycoSwarm with Cardiovascular selected on the body map.",
    },
  ],
  "knee-mri-reader": [
    {
      title: "Matching scans across machines",
      body: "Two scanners can give the same view different names. I used the image orientation and scan settings to put each study’s six views in the same order.",
      image: "/work/knee-mri/viewer.webp",
      width: 2016,
      height: 1281,
      alt: "Knee MRI study with series navigator and findings.",
    },
    {
      title: "Testing on 58 labeled scans",
      body: "Of 4,407 studies, 58 had expert labels. For each of those 58, I evaluated only models trained on other cases. Their average AUC across the 12 findings was 0.843.",
      image: "/work/knee-mri/validation.webp",
      width: 2016,
      height: 1688,
      alt: "Per-finding AUC chart and the strict out-of-fold evaluation.",
    },
  ],
  "heart-disease-prediction": [
    {
      title: "Reading the bars",
      body: "Select a bar to edit the measurement it represents. I kept the original prediction beside the edited one so you can compare them directly.",
      image: "/work/heart/simulator.webp",
      width: 1994,
      height: 1277,
      alt: "CardioSense chart showing how much each input raises or lowers the score.",
    },
    {
      title: "A difference of 0.0002",
      body: "The random forest had a test AUC of 0.9193. Logistic regression was close at 0.9191 and gave me a weight for every input, so I used it for the simulator.",
      image: "/work/heart/roc.webp",
      width: 1837,
      height: 819,
      alt: "ROC curves and evaluation scores for the three models.",
    },
  ],
};
