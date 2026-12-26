import type { Project } from "../types";

/* ===========================================================================
 * 05 · KNEE MRI READER
 *
 * The prose here is rewritten. Every number is the one that was in the old
 * file; the sentences around them are not, because the old ones read like a
 * conference abstract ("A model is only as useful as its delivery").
 * ======================================================================== */

export const kneeMri: Project = {
  n: "05",
  slug: "knee-mri-reader",
  title: "Knee MRI Reader",
  category: "ML / Imaging",
  year: "2026",
  world: "reading",
  display: "plex",
  oneLiner:
    "A PyTorch model that scores 12 knee MRI findings, with a viewer for comparing its scores to radiology reports. Macro AUC 0.843, strict out-of-fold.",
  did: "The whole chain, from raw DICOM to a browser reading station.",
  outcome: "0.843 macro AUC, strict out-of-fold",
  media: {
    // A capture of the deployed reading station. See scripts/capture-live.sh.
    src: "/work/knee-mri/viewer.webp",
    alt: "The redesigned Knee MRI station: a large sagittal preview, series navigation and held-out scores beside radiologist annotations.",
  },
  built: ["PyTorch", "DINOv2", "ONNX Runtime", "Next.js", "React"],
  // ⚠ No `repo` here on purpose: M4tyu633/knee-mri-reader is PRIVATE, so a
  // source link would 404 for every visitor. Add it if the repo is opened up.
  links: { demo: "https://knee-mri-reader.vercel.app/" },
  linkLabels: { demo: "Open the viewer" },
  facts: [
    {
      label: "Dataset",
      value: "RSNA Knee Abnormality Detection, 4,407 studies",
    },
    {
      label: "Architecture",
      value: "DINOv2 + cross-view attention, 20-model ensemble",
    },
    { label: "Validation", value: "0.843 macro AUC, strict out-of-fold" },
    {
      label: "Inference",
      value: "Single-member serverless ONNX, client-side DICOM parsing",
    },
    { label: "Findings", value: "Twelve, scored simultaneously" },
  ],

  lede: "I built a PyTorch model that combines multiple MRI series to flag 12 knee findings, then made a viewer that shows its scores alongside the radiologist’s notes. The research model scored 0.843 macro AUC on strict out-of-fold evaluation.",

  sections: [
    {
      n: "01",
      heading: "Sorting the MRI series",
      blocks: [
        {
          kind: "p",
          text: "A study can include 3 to 12 series. I read the direction vectors in the DICOM ImageOrientationPatient field and combine the plane with the scan type and fat suppression settings.",
        },
        {
          kind: "p",
          text: "I use one fat-suppressed view in each plane, plus sagittal proton density, coronal T1 and sagittal T1. I sorted the slices into a consistent order and mirrored right knees.",
        },
      ],
    },
    {
      n: "02",
      heading: "Getting labels from written reports",
      blocks: [
        {
          kind: "figures",
          items: [
            {
              value: "58",
              label: "Studies with expert labels",
            },
            {
              value: "4,349",
              label: "Studies with written reports only",
            },
            {
              value: "9",
              label: "Report languages",
            },
          ],
        },
        {
          kind: "p",
          text: "A keyword search can find “ACL tear” in a report that says “no evidence of ACL tear.” I used three language models to label the reports and took a majority vote.",
        },
        {
          kind: "p",
          text: "I used the expert-labeled cases to evaluate the results separately.",
        },
      ],
    },
    {
      n: "03",
      heading: "Combining six views",
      blocks: [
        {
          kind: "p",
          text: "A frozen DINOv2 model extracts features from each slice. I pooled those features within each series and used attention across views. Each of the 12 classification heads can give the six views different weights.",
        },
      ],
    },
    {
      n: "04",
      heading: "Training scores and held-out results",
      blocks: [
        {
          kind: "figures",
          items: [
            {
              value: "0.843",
              label: "Out-of-fold macro AUC",
              tone: "good",
            },
            {
              value: "0.997",
              label: "Training macro AUC",
              tone: "bad",
            },
          ],
          caption: "The same 20-model ensemble, evaluated two ways.",
        },
        {
          kind: "p",
          text: "I split the studies into five folds. For each evaluation case, I used only the four models trained on other folds. I converted the scores to percentile ranks first because the models used different scales.",
        },
        {
          kind: "p",
          text: "AUC measures how well the model ranks positive cases above negative ones. The macro average gives each finding equal weight. These are six of the individual AUCs.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Medial osteoarthritis",
              value: "0.96",
            },
            {
              key: "Baker’s cyst",
              value: "0.95",
            },
            {
              key: "Joint effusion",
              value: "0.95",
            },
            {
              key: "ACL tear",
              value: "0.88",
            },
            {
              key: "Lateral osteoarthritis",
              value: "0.71",
            },
            {
              key: "Lateral meniscus tear",
              value: "0.64",
            },
          ],
        },
      ],
    },
    {
      n: "05",
      heading: "Sample cases and uploaded scans",
      blocks: [
        {
          kind: "p",
          text: "The sample viewer shows one frame from each series alongside the original report and the held-out scores. You can switch series, zoom in and adjust contrast.",
        },
        {
          kind: "p",
          text: "On upload, the browser reads the DICOM file and sends processed image data to a separate ONNX model. The ensemble’s evaluation score doesn’t apply to that model. The viewer is a research demo.",
        },
      ],
    },
  ],
};
