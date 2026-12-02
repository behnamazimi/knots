import type { KnotDef } from "./types";

// A rail runs along x at z = 0, high above the table on two posts, so the rope hangs from it. The
// rope crosses the rail in the y-z plane, so the loop it makes faces x; the camera looks straight
// from the front (+z), along the rail's length. The standing part comes along the table from the front
// right, its end held there as if a load pulled it, and hangs in front of the rail. The rope goes up
// over the rail, slanting to the left, and a hand holds the end straight out behind it.
const R = 0.012;
const RAIL = 0.016; // rail radius
const RAIL_Y = 0.6; // rail centre height
const F = RAIL + R; // rope hanging against the rail is this far in front of (or behind) its centre
const SPAN = 0.35; // the posts stand at x = ±SPAN
const XS = 0.04; // the standing part hangs at this x
const LX = XS - 0.1; // the end comes down behind the rail, left of the standing part
const CORNER = 0.1538; // where the standing part turns up off the table
const TOP = RAIL_Y + F; // the rope crosses the top of the rail at this height
const HAND = 0.8741; // the hand holds the end 25 cm from its tip; the rest is kept for the last hitch

export const tautLineHitch: KnotDef = {
  id: "taut-line-hitch",
  name: "Taut-line hitch",
  summary:
    "An adjustable loop that grips its own standing part. Slide it to tighten a tent guy line or a clothesline.",
  ropes: [
    {
      length: 1.979,
      radius: R,
      start: [
        [XS + 0.1, R, 0.25],
        [XS, R, F],
        [XS, RAIL_Y, F],
        [XS - 0.02, TOP, 0],
        [LX, TOP, -1.1],
      ],
    },
  ],
  props: [
    { kind: "cylinder", a: [-SPAN - 0.03, RAIL_Y, 0], b: [SPAN + 0.03, RAIL_Y, 0], radius: RAIL },
    { kind: "cylinder", a: [-SPAN, 0, 0], b: [-SPAN, RAIL_Y, 0], radius: RAIL },
    { kind: "cylinder", a: [SPAN, 0, 0], b: [SPAN, RAIL_Y, 0], radius: RAIL },
  ],
  camera: { position: [0, 0.5, 1.73], target: [0, 0.3, 0] },
  // Softer twist and less friction than the shared rope, picked by eye in the ?tune playground.
  physics: { twist: 0.005, friction: 0.3 },
  duration: 18.6,
  steps: [
    { t: 0, title: "Drop the end over the rail" },
    { t: 2.2, title: "Wrap the standing part, through the loop" },
    { t: 6.0, title: "Slide the turn up" },
    { t: 7.6, title: "Wrap again, above the first" },
    { t: 12.7, title: "Below, wrap once and tuck under itself" },
    { t: 16.0, title: "Pull both sides tight" },
    { t: 17.4, title: "Done: a taut-line hitch" },
  ],
  guides: [
    // The load holds the standing part's end until everything lets go together.
    { at: 0, grab: 0, force: 3000, path: [{ t: 17.4 }] },
    // A hand pulls the standing part taut where it meets the table, so the end can be laid across it.
    {
      at: CORNER,
      grab: 2.2,
      force: 3000,
      path: [{ t: 2.6, p: [XS, R, 0.08] }, { t: 16.0 }],
    },
    // Friction on the rail: the rope does not slide over it once the standing part is taut.
    { at: 0.4414, grab: 2.7, force: 3000, path: [{ t: 16.0 }] },

    // While the end goes through, the other hand holds the loop's left side just under the rail,
    // as a person would, so the end passes it instead of dragging it along.
    { at: 0.5244, grab: 5.0, force: 300, path: [{ t: 6.4 }] },
    { at: 0.5244, grab: 10.6, force: 300, path: [{ t: 11.6 }] },

    // A thumb pinches the crossing against the standing part once it is drawn up, so it does not slide
    // down while the end goes round and through; then it slides the turn up the standing part towards
    // the rail, which makes the loop smaller, and keeps the turn there while the second one goes on.
    {
      at: 0.5856,
      grab: 4.2,
      force: 300,
      path: [{ t: 6.0 }, { t: 7.0, p: [XS - 0.04, 0.475, 0.06] }, { t: 12.7 }],
    },

    // The same thumb pinches the second crossing and sets it just above the first.
    {
      at: 0.6993,
      grab: 9.6,
      force: 300,
      path: [{ t: 9.9, p: [XS - 0.04, 0.53, 0.05] }, { t: 12.7 }],
    },

    // For the last hitch the thumb lets go of the turns and holds only the rope coming down from them
    // into the hitch, a little off the standing part, so the tip can go under it.
    {
      at: 0.8741,
      grab: 14.0,
      force: 300,
      path: [{ t: 14.4, p: [XS - 0.1, 0.48, -0.04] }, { t: 16.0 }],
    },

    // Once the tip is through, the thumb, the hand at the corner and the rail let go, so pulling the
    // standing part draws rope over the rail and tightens the knot; two hands tighten it:
    // one takes the standing part a few centimetres below the knot and pulls it down, the other the end.
    { at: 0.33, grab: 16.0, force: 300, path: [{ t: 17.2, p: [XS, 0.33, F] }, { t: 17.4 }] },

    // For the last hitch the hand takes the very tip: just below the turns, outside the loop, across the
    // front of the standing part, round behind it, and out to the left under the rope coming down from
    // the turns, as in a half hitch.
    {
      at: 1,
      grab: 12.7,
      force: 300,
      path: [
        { t: 13.2, p: [XS - 0.07, 0.46, -0.06] },
        { t: 13.6, p: [XS - 0.06, 0.45, 0.09] },
        { t: 14.0, p: [XS + 0.06, 0.44, 0.09] },
        { t: 14.4, p: [XS + 0.06, 0.44, -0.02] },
        { t: 14.8, p: [XS + 0.03, 0.48, -0.06] },
        // Then, staying up, back to the front through the loop just made: between the standing part
        // and the rope coming down from the turns, over the wrap across the front and under the rope
        // from the turns, and out to the front left.
        { t: 15.2, p: [XS - 0.04, 0.46, -0.08] },
        { t: 15.6, p: [XS - 0.07, 0.46, 0.03] },
        { t: 16.0, p: [XS - 0.13, 0.45, 0.1] },

        // Pull the end down and to the left, together with the standing part, to draw the knot tight.
        { t: 17.2, p: [XS - 0.3, 0.4, 0.2] },
        // Both hands and the load let go together, and the knot settles on its own.
        { t: 17.4 },
      ],
    },

    // The end: swung down round the top of the rail, keeping the tail straight, to hang behind the
    // rail, left of the standing part.
    {
      at: HAND,
      grab: 0,
      force: 300,
      path: [
        { t: 0.4 },
        { t: 1.1, p: [LX, TOP - 0.45, -0.65] },
        { t: 1.7, p: [LX, 0.06, -F - 0.01] },
        { t: 2.2 },

        // Up and back, so the loop opens; then across the near side of the standing part, and out to
        // the right to draw up the slack that hangs in the loop, so the turn stays small.
        { t: 2.7, p: [XS - 0.05, 0.44, -0.1] },
        { t: 3.2, p: [XS - 0.04, 0.49, -0.02] },
        { t: 3.6, p: [XS - 0.035, 0.5, 0.08] },
        { t: 4.2, p: [XS - 0.04, 0.51, 0.6] },

        // Round behind it, close, and through the loop towards the camera just under the rail, where
        // the loop's two sides are held apart by the rail and cannot close.
        { t: 4.6, p: [XS + 0.2, 0.52, 0.3] },
        { t: 4.9, p: [XS + 0.05, 0.52, 0.08] },
        { t: 5.2, p: [XS + 0.04, 0.54, 0.0] },
        { t: 5.6, p: [XS + 0.05, 0.56, -0.002] },
        { t: 6.0, p: [XS - 0.15, 0.56, -0.002] },
        { t: 6.4, p: [XS - 0.22, 0.53, 0.02] },

        // Take up the slack while the turn is slid up, so the turn closes on the standing part.
        { t: 7.0, p: [XS - 0.32, 0.475, 0.04] },
        { t: 7.6 },

        // Pull the end a little more so the loop tightens some, and the end is not loose.
        { t: 8.0, p: [XS - 0.4, 0.495, 0.04] },

        // Swing the end round in front, staying up near the rail, so its tip points at the standing part.
        { t: 8.3, p: [XS - 0.44, 0.55, 0.08] },
        { t: 8.6, p: [XS - 0.3, 0.58, 0.12] },
        { t: 8.9, p: [XS - 0.14, 0.56, 0.06] },

        // The second turn, the same way, just above the first and inside the loop: across the near
        // side of the standing part and out to the right to draw up the slack, round behind it,
        // through the loop just under the rail, and the slack taken up.
        { t: 9.2, p: [XS - 0.05, 0.56, 0.08] },
        { t: 9.6, p: [XS - 0.05, 0.56, 0.35] },
        { t: 9.9, p: [XS + 0.15, 0.56, 0.2] },
        { t: 10.2, p: [XS + 0.05, 0.56, 0.06] },
        { t: 10.5, p: [XS + 0.04, 0.565, 0.0] },
        { t: 10.8, p: [XS + 0.05, 0.57, -0.002] },
        { t: 11.2, p: [XS - 0.15, 0.57, -0.002] },
        { t: 11.6, p: [XS - 0.22, 0.56, 0.02] },
        { t: 12.2, p: [XS - 0.24, 0.54, 0.04] },
        { t: 12.7 },
      ],
    },
  ],
};
