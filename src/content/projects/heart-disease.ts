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
  outcome: "0.919 holdout AUC · Random Forest recall 89.2%",
  media: {
    src: "/work/heart/instrument.webp",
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
    { label: "Random Forest holdout", value: "0.919 AUC · 89.2% recall" },
    {
      label: "Random Forest cross-validation",
      value: "0.891 ± 0.019 AUC · five stratified folds",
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
      heading: "Combining records from four hospitals",
      blocks: [
        {
          kind: "p",
          text: "The data comes from Cleveland, Hungary, Switzerland and Long Beach. The pipeline fills missing numbers with the training-set median, standardizes them and one-hot encodes the categories. I fit those steps on the training data only, so nothing leaks in from the test set. The browser reuses the same saved values.",
        },
      ],
    },
    {
      n: "02",
      heading: "Comparing the three models",
      blocks: [
        {
          kind: "figures",
          caption: "Holdout AUC on the 20% of records set aside for testing.",
          items: [
            { value: "0.919", label: "Random forest" },
            { value: "0.919", label: "Logistic regression" },
            { value: "0.917", label: "Gradient boosting" },
          ],
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Random forest",
              value: "89.2% holdout recall, 0.891 ± 0.019 cross-validated AUC",
            },
            {
              key: "Logistic regression",
              value: "88.2% holdout recall, 0.884 ± 0.015 cross-validated AUC",
            },
            {
              key: "Gradient boosting",
              value: "90.2% holdout recall, 0.881 ± 0.016 cross-validated AUC",
            },
          ],
        },
        {
          kind: "p",
          text: "With scores this close, I chose the browser model by how well I could explain it. The results describe a historical dataset and haven’t been validated for clinical use.",
        },
      ],
    },
    {
      n: "03",
      heading: "How a score breaks down",
      blocks: [
        {
          kind: "image",
          src: "/work/heart/contributions.webp",
          alt: "The contribution of each input to the score for one CardioSense record.",
          caption: "One record from the UCI dataset.",
        },
        {
          kind: "p",
          text: "The browser standardizes each number, looks up the coefficient for each category and adds all 13 terms to an intercept. A sigmoid turns that total into a probability. Every term stays visible, including the ones that lower the score.",
        },
        {
          kind: "aside",
          label: "Reading the chart",
          text: "Each bar is one of the model’s own terms, measured in log-odds, so the chart needs no approximation such as SHAP. It explains how the model reached its score. It doesn’t show what causes heart disease.",
        },
      ],
    },
    {
      n: "04",
      heading: "Trying your own values",
      blocks: [
        {
          kind: "p",
          text: "The app opens with two records from the dataset. Changes appear in percentage points and Reset restores the original record. It’s a way to see how a model responds to its inputs, and it doesn’t offer medical advice.",
        },
      ],
    },
  ],
};
