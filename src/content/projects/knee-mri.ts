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
    src: "/work/knee-mri/reading-room.webp",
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
      heading: "Making every study line up",
      blocks: [
        {
          kind: "p",
          text: "One study can contain 3 to 12 image series from a GE, Siemens or Philips scanner. Series names, slice spacing and the side of the body all vary. A model can’t learn much from those images until every study is arranged the same way.",
        },
        {
          kind: "p",
          text: "I read the direction vectors in the DICOM `ImageOrientationPatient` field, work out each volume’s anatomical plane and sort the series into six view types. Three are fat-suppressed, one in each plane. The others are sagittal proton density, coronal T1 and sagittal T1. Slices follow a fixed anatomical order and right knees are mirrored, so the same structure appears in the same place in every study.",
        },
      ],
    },
    {
      n: "02",
      heading: "Turning written reports into labels",
      blocks: [
        {
          kind: "figures",
          items: [
            { value: "58", label: "Studies with expert labels" },
            { value: "4,349", label: "Studies with only a written report" },
            { value: "9", label: "Languages across the reports" },
          ],
        },
        {
          kind: "p",
          text: "The reports were written in English, Spanish, German, Greek, Bulgarian, Turkish, Portuguese, Italian and French. Keyword matching breaks on phrases such as *“no evidence of ACL tear”* because it finds the tear and misses the negation. That teaches the model a wrong answer with full confidence.",
        },
        {
          kind: "p",
          text: "I prompted three language models with clinical examples and took a majority vote. Checked against the 58 expert-labeled studies, the vote reached 0.89 agreement, compared with 0.87 for a single model. The difference held up under a paired bootstrap test.",
        },
        {
          kind: "aside",
          label: "What helped most",
          text: "Cleaner labels improved the score more than any change I made to the architecture.",
        },
      ],
    },
    {
      n: "03",
      heading: "Letting each finding choose its views",
      blocks: [
        {
          kind: "p",
          text: "Different problems show up best in different planes. ACL tears are clearest on sagittal images. Joint effusion and popliteal cysts are mainly read on axial images. Cartilage loss and bone marrow lesions need coronal T1 and fat-suppressed views.",
        },
        {
          kind: "p",
          text: "A frozen DINOv2 backbone extracts features from each slice and pools them across the series. A cross-view attention module then feeds 12 separate classification heads, so each finding learns how much weight to give each of the six views.",
        },
      ],
    },
    {
      n: "04",
      heading: "Why I report 0.843",
      blocks: [
        {
          kind: "figures",
          caption: "The same 20-model ensemble, scored two ways.",
          items: [
            {
              value: "0.843",
              label: "Macro AUC on studies the models hadn’t seen",
              tone: "good",
            },
            {
              value: "0.997",
              label: "Macro AUC on their own training data",
              tone: "bad",
            },
          ],
        },
        {
          kind: "p",
          text: "The higher number mostly measures memory. For the out-of-fold score, each of the 58 expert-labeled studies is scored only by models that never trained on it, which is closer to how the ensemble would handle a new patient.",
        },
        {
          kind: "p",
          text: "AUC describes ranking. Given one knee with a finding and one without, an AUC of 0.843 means the model scores the right one higher about 84 times out of 100. It doesn’t set a cutoff for diagnosis, and 58 studies is a small test set.",
        },
        {
          kind: "ledger",
          rows: [
            { key: "Medial osteoarthritis", value: "0.96" },
            { key: "Baker’s cyst", value: "0.95" },
            { key: "Joint effusion", value: "0.95" },
            { key: "ACL tear", value: "0.88" },
            { key: "Lateral osteoarthritis", value: "0.71" },
            { key: "Lateral meniscus tear", value: "0.64" },
          ],
        },
        {
          kind: "p",
          text: "Those are three of the strongest findings, one from the middle and the two weakest. The ensemble combines 20 models across a five-fold stratified split. I converted each model’s scores to percentile ranks before combining them because raw scores from different folds sit on different scales, and AUC depends only on order.",
        },
      ],
    },
    {
      n: "05",
      heading: "Using the viewer",
      blocks: [
        {
          kind: "p",
          text: "Choose a study, switch between its series, adjust the zoom and contrast and compare 12 held-out scores with the radiologist’s annotations and original report. The sample cases show one frame from each series.",
        },
        {
          kind: "p",
          text: "You can also upload a scan. The browser reads the DICOM file locally and sends a processed image tensor to one exported ONNX model. That model is separate from the 20-model ensemble, so the 0.843 result doesn’t describe it. The project is for research and isn’t a diagnostic tool.",
        },
        {
          kind: "image",
          src: "/work/knee-mri/reading-room.webp",
          alt: "The viewer with a scan preview, series navigation and a score for each finding.",
          caption: "The viewer, with the 12 scores on the right.",
        },
      ],
    },
  ],
};
