import type { KnotDef } from "./types";

// Tan comes from the right and folds back along the far side of the table (-z).
// Blue comes from the left, wraps the two legs and exits on the same side as the tan tail.
const THICK = 0.015;
const THIN = 0.01;
const W = 0.05;
const LEG = 0.8;
const TAIL = 0.32;
const TURN = Math.PI * W;
const TAN = LEG + TURN + TAIL;
const START = LEG + 0.26;
const BLUE = 1.35;

export const sheetBend: KnotDef = {
  id: "sheet-bend",
  name: "Sheet bend",
  summary:
    "Join two ropes of varying thickness by wrapping the thinner rope around a bight in the thicker one.",
  ropes: [
    {
      length: BLUE,
      radius: THIN,
      color: "#2f5fb3",
      start: [
        [-0.18 - BLUE, THIN, 0.13],
        [-0.18, THIN, 0.13],
      ],
    },
    {
      length: TAN,
      radius: THICK,
      start: [
        [START, THICK, W],
        [START - TAN, THICK, W],
      ],
    },
  ],
  // Look slightly along the bight to keep the blue tip in view as it swings around.
  camera: { position: [-0.055, 1.25, 0.81], target: [0.035, 0.02, 0.11] },
  duration: 13.5,
  steps: [
    { t: 0, title: "Fold the thicker tan rope back to form a bight" },
    { t: 2.6, title: "Bring the blue end up through the bight" },
    { t: 5.2, title: "Wrap the blue end behind both tan strands" },
    { t: 7.3, title: "Tuck the blue end under itself, above both tan strands" },
    { t: 9.6, title: "Snug the tails, then pull on both standing parts to tighten" },
    { t: 12.8, title: "Done: a sheet bend" },
  ],
  guides: [
    // Fold the bight, then lift its curved end to let blue enter from below.
    {
      rope: 1,
      at: LEG / TAN,
      grab: 0.2,
      force: 45,
      path: [{ t: 2.3, p: [0, THICK, W] }, { t: 2.8 }],
    },
    {
      rope: 1,
      at: 1,
      grab: 0.2,
      path: [
        { t: 0.8, p: [-0.24, 0.03, -0.11] },
        { t: 2.6, p: [TAIL, THICK, -W] },
      ],
    },
    {
      rope: 1,
      at: (LEG + TURN / 2) / TAN,
      grab: 2.6,
      path: [{ t: 3, p: [-W, 0.055, 0] }, { t: 3.7 }, { t: 4.1, p: [-W, THICK, 0] }, { t: 9.6 }],
    },
    { at: 0.5 / BLUE, grab: 4.5, path: [{ t: 9.6 }] },
    // Raise both legs together for the wrap.
    {
      rope: 1,
      at: (LEG - 0.27) / TAN,
      grab: 5.2,
      path: [
        { t: 5.7, p: [0.27, 0.08, W] },
        { t: 6.9 },
        { t: 7.3, p: [0.27, THICK, W] },
        { t: 9.6 },
      ],
    },
    {
      rope: 1,
      at: (LEG + TURN + 0.27) / TAN,
      grab: 5.2,
      path: [
        { t: 5.7, p: [0.27, 0.08, -W] },
        { t: 6.9 },
        { t: 7.3, p: [0.27, THICK, -W] },
        { t: 9.6 },
      ],
    },
    // Open a gap between the first blue crossing and the tan bight for the tuck.
    {
      at: (BLUE - 0.41) / BLUE,
      grab: 7.3,
      force: 50,
      path: [{ t: 7.9, p: [0.1, 0.11, -0.05] }, { t: 9 }, { t: 9.5, p: [0.1, 0.06, -0.05] }],
    },
    {
      at: 1,
      grab: 2.6,
      force: 90,
      path: [
        { t: 3.3, p: [-0.1, THIN, 0] },
        { t: 4, p: [0.06, THIN, -0.01] },
        { t: 4.3, p: [0.1, 0.055, -W] },
        { t: 4.6, p: [0.16, THIN, -0.12] },
        // Sweep clockwise into the wrap so the tip leads instead of doubling back across blue.
        { t: 5.2, p: [0.46, THIN, -0.24] },
        { t: 5.6, p: [0.46, THIN, -0.16] },
        { t: 5.9, p: [0.39, THIN, -0.1] },
        { t: 6.3, p: [0.26, THIN, -0.04] },
        { t: 6.7, p: [0.24, THIN, 0.06] },
        { t: 7.3, p: [0.16, THIN, 0.19] },
        { t: 7.7, p: [0.08, 0.055, 0.13] },
        { t: 8.1, p: [0.07, 0.05, W] },
        { t: 8.5, p: [0.09, 0.07, -0.02] },
        { t: 8.9, p: [0.08, 0.07, -0.12] },
        { t: 9.6, p: [-0.035, 0.025, -0.17] },
      ],
    },
    // Dress the tails on the far side before loading the standing parts.
    {
      at: 1,
      grab: 9.6,
      compliance: 0.001,
      force: 350,
      path: [{ t: 10.5, p: [-0.19, 0.02, -0.18] }, { t: 12.4 }],
    },
    {
      rope: 1,
      at: 1,
      grab: 9.6,
      compliance: 0.001,
      force: 350,
      path: [{ t: 10.5, p: [0.28, 0.025, -0.13] }, { t: 12.4 }],
    },
    {
      at: 0,
      grab: 10.5,
      compliance: 0.0015,
      force: 350,
      path: [{ t: 12.2, p: [-1.06, 0.04, 0.045] }, { t: 12.8 }],
    },
    {
      rope: 1,
      at: 0,
      grab: 10.5,
      compliance: 0.0015,
      force: 350,
      path: [{ t: 12.2, p: [1.0, 0.04, 0.045] }, { t: 12.8 }],
    },
  ],
};
