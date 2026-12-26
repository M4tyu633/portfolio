import projectRoles from "./project-roles.json";
import type { WorldId } from "./types";

type Presentation = {
  name: string;
  headline: string;
  caption: string;
  technical: string;
  signals: { label: string; value: string }[];
};
export const presentations: Partial<Record<WorldId, Presentation>> = {
  khan: {
    name: "Khanpanion",
    headline: "Finding the gap behind a wrong answer",
    caption: "College preparation, connected.",
    technical: "Next.js / TypeScript / Deterministic learning engine",
    signals: [
      { label: "Engineering", value: "TypeScript prerequisite graph" },
      { label: "Delivery", value: "Progress saved on device" },
      { label: "Recognition", value: "Grand Champion · KEIC 2026" },
    ],
  },
  egov: {
    name: "eGovMed",
    headline: "A hospital visit across eight services",
    caption: "Your health visit starts on your phone.",
    technical: "React / Express / Eight government integrations",
    signals: [
      { label: "My role", value: projectRoles.egovmed },
      { label: "Architecture", value: "Live and offline adapters" },
      { label: "Recognition", value: "Grand Champion · eGov Hackathon PH" },
    ],
  },
  glyco: {
    name: "GlycoSwarm AI",
    headline: "Four agents review the same lab results",
    caption: "Four perspectives. One inspectable workflow.",
    technical: "LangGraph / FastAPI / Next.js",
    signals: [
      { label: "My role", value: projectRoles["glycoswarm-ai"] },
      { label: "Architecture", value: "Four specialists → synthesis" },
      { label: "Artifact", value: "Preserved research prototype" },
    ],
  },
  chip8: {
    name: "CHIP—8",
    headline: "How a CHIP-8 game runs",
    caption: "A complete machine, in your browser.",
    technical: "C++ / Raylib / WebAssembly",
    signals: [
      {
        label: "Implementation",
        value: "35 instructions · real-time debugger",
      },
      { label: "Validation", value: "106 core assertions" },
      { label: "Delivery", value: "Native + browser · six original ROMs" },
    ],
  },
  reading: {
    name: "Knee MRI Reader",
    headline: "Combining six views of a knee MRI",
    caption: "Multi-view learning. A real reading station.",
    technical: "PyTorch / DINOv2 / ONNX / Next.js",
    signals: [
      { label: "Pipeline", value: "DICOM → multi-view model → viewer" },
      { label: "Validation", value: "0.843 macro AUC · strict out-of-fold" },
      { label: "Scope", value: "12 findings · research demonstration" },
    ],
  },
  cardio: {
    name: "CardioSense",
    headline: "What changes a heart risk score?",
    caption: "Change an input. Follow its contribution.",
    technical: "Python / scikit-learn / TypeScript",
    signals: [
      { label: "Research", value: "920 UCI records · three model families" },
      { label: "Benchmark", value: "0.919 Random Forest holdout AUC" },
      { label: "Browser", value: "Logistic Regression · local inference" },
    ],
  },
};
