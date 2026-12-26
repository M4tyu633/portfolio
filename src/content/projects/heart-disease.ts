import type { Project } from "../types";
export const heartDisease: Project = {
  n: "06",
  slug: "heart-disease-prediction",
  title: "CardioSense",
  category: "ML / Clinical",
  year: "2025",
  world: "cardio",
  display: "plex",
  oneLiner:
    "A research demo comparing three heart disease models on 920 patient records. Change a measurement and see how much it moves the score.",
  did: "Data preparation, model comparison, and the browser risk instrument.",
  outcome: "0.9193 holdout AUC · Random forest recall 89.2%",
  media: {
    src: "/work/heart/simulator.webp",
    alt: "CardioSense showing real UCI inputs, signed Logistic Regression contributions and the locally computed model probability.",
  },
  built: ["Python", "scikit-learn", "pandas", "Next.js", "TypeScript"],
  links: {
    demo: "https://cardiosense-app.vercel.app",
  },
  linkLabels: { demo: "Open CardioSense" },
  facts: [
    {
      label: "Dataset",
      value: "UCI Heart Disease · 920 records · four hospitals",
    },
    {
      label: "Research comparison",
      value: "Random Forest · Gradient Boosting · Logistic Regression",
    },
    { label: "Random Forest holdout", value: "0.9193 AUC · 89.2% recall" },
    {
      label: "Random Forest cross-validation",
      value: "0.8913 ± 0.0186 AUC · five stratified folds",
    },
    {
      label: "Browser model",
      value: "Exported Logistic Regression · local inference",
    },
    {
      label: "Local explanation",
      value: "Signed additive log-odds contributions",
    },
  ],
  lede: "I compared three models and built a browser demo that breaks down a prediction by input. Change a value such as cholesterol to see how much it shifts the score. CardioSense is a research demonstration and doesn’t provide medical advice.",
  sections: [
    {
      n: "01",
      heading: "Keeping test data separate",
      blocks: [
        {
          kind: "p",
          text: "I set aside 20% of the UCI records for testing. I used only the training data to calculate medians for missing values, scale the numbers and encode categories. The browser loads the saved transformations.",
        },
      ],
    },
    {
      n: "02",
      heading: "Model comparison",
      blocks: [
        {
          kind: "figures",
          items: [
            {
              value: "0.9193",
              label: "Random forest",
            },
            {
              value: "0.9191",
              label: "Logistic regression",
            },
            {
              value: "0.9171",
              label: "Gradient boosting",
            },
          ],
          caption: "AUC on the held-out test set.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Random forest",
              value: "89.2% test recall · 0.891 ± 0.019 cross-validated AUC",
            },
            {
              key: "Logistic regression",
              value: "88.2% test recall · 0.8845 ± 0.0145 cross-validated AUC",
            },
            {
              key: "Gradient boosting",
              value: "90.2% test recall · 0.8809 ± 0.0156 cross-validated AUC",
            },
          ],
        },
        {
          kind: "p",
          text: "Gradient boosting had the highest recall even though it ranked third by test AUC. These results describe the historical dataset. The models haven’t been validated for clinical use.",
        },
      ],
    },
    {
      n: "03",
      heading: "Calculating each bar",
      blocks: [
        {
          kind: "p",
          text: "The browser multiplies each transformed input by its weight, adds the 13 contributions to an intercept and applies a sigmoid to get the probability.",
        },
        {
          kind: "p",
          text: "Each bar shows one contribution in log-odds. Its direction tells you whether that input raises or lowers the model’s score for that record.",
        },
      ],
    },
    {
      n: "04",
      heading: "Editing a sample record",
      blocks: [
        {
          kind: "p",
          text: "The simulator keeps the original and edited predictions side by side. It shows the difference in percentage points. Restore the original record to start again.",
        },
      ],
    },
  ],
};
