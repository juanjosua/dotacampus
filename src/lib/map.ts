// Real Dota 2 layout for patch 7.42, scaled to 0..100 on both axes (y down). We are always Radiant (bottom-left).
// Traced from Liquipedia's map overlays (buildings, runes, camps, neutral buildings), then moved by hand for every
// terrain change in the official 7.39–7.42 notes (mid towers, Twin Gates, Tormentor, Lotus Pools, Wisdom Shrines,
// camp demotions). Accurate to roughly one tree line, not to the unit.
type P = [number, number];

export const POI: Record<string, P> = {
  radFountain: [5.6, 90], radAncient: [14.7, 81.1], radBase: [18, 78],
  radTopT1: [12.1, 40.1], radTopT2: [11.8, 55.5], radTopT3: [10.5, 69.9],
  radMidT1: [40.7, 57.3], radMidT2: [30.1, 65.6], radMidT3: [20.4, 75.3],
  radBotT1: [75.7, 85.6], radBotT2: [45.7, 86.2], radBotT3: [23.6, 83.9],
  direFountain: [88.5, 14], direAncient: [79.3, 22.4], direBase: [76, 25],
  direBotT1: [83.3, 63.4], direBotT2: [84, 48.4], direBotT3: [83.4, 32.6],
  direMidT1: [52.4, 45.6], direMidT2: [63, 37.8], direMidT3: [72.7, 28.6],
  direTopT1: [21.4, 17], direTopT2: [47, 17], direTopT3: [67.9, 18.4],
  topMeet: [12, 27], midMeet: [46.5, 51.5], botMeet: [84, 74],
  topCorner: [11.5, 17.5], botCorner: [84.5, 85.5],
  runeTop: [38.6, 44.1], runeBot: [54.3, 57.2], river: [46.5, 51.5],
  bountyRad: [50.7, 77], bountyDire: [42, 25.7],
  roshTop: [31.5, 36.5], roshBot: [65.5, 65.5],
  tormentorSE: [91.5, 82.5], tormentorNW: [8, 15],
  twinGateBot: [68.2, 93.7], twinGateTop: [32.6, 1.8],
  lotusTop: [5.5, 27.5], lotusBot: [92.5, 77.5],
  shrineRad: [3, 46.5], shrineDire: [94.5, 58.5],
  outpostRad: [24.7, 53], outpostDire: [67.1, 53],
  radJungle: [50, 72], radPull: [74, 78], radTriangle: [24, 48], radAncients: [22, 52],
  direJungle: [48, 27], direPull: [27, 22.5], direTriangle: [72, 52], direAncients: [71.7, 48.4],
};

export type Side = "rad" | "dire";
export type Tier = "small" | "medium" | "large" | "ancient";
/** `evolves`: river (amphibian) camps upgrade one creep every 5:00 until 30:00, ending at this tier. */
export type Camp = { at: P; side: Side; tier: Tier; evolves?: Tier };

// 14 camps a side: 2 small, 5 medium, 3 large, 1 ancient dry camps + 3 river camps.
export const CAMPS: Camp[] = [
  // Radiant
  { at: [73, 77.9], side: "rad", tier: "small" }, // safe lane pull
  { at: [5, 58], side: "rad", tier: "small" }, // offlane defender's gate (7.41: was medium)
  { at: [39.5, 73.7], side: "rad", tier: "medium" },
  { at: [60.8, 68.7], side: "rad", tier: "medium" },
  { at: [27.9, 41.4], side: "rad", tier: "medium" }, // triangle (7.40: was large)
  { at: [32.9, 93.7], side: "rad", tier: "medium" }, // by bottom T3 (7.40: was large)
  { at: [88.5, 90], side: "rad", tier: "medium" }, // old Twin Gate high ground (7.41 ancient → medium, moved in 7.42)
  { at: [75.9, 66.4], side: "rad", tier: "large" }, // safe lane hard pull
  { at: [43.2, 64.7], side: "rad", tier: "large" }, // by mid T1
  { at: [3.5, 52.5], side: "rad", tier: "large" }, // by the Wisdom Shrine
  { at: [22, 52], side: "rad", tier: "ancient" }, // triangle
  { at: [73.5, 94.5], side: "rad", tier: "small", evolves: "large" },
  { at: [53, 74], side: "rad", tier: "medium", evolves: "ancient" }, // by the bounty rune
  { at: [50, 90], side: "rad", tier: "medium", evolves: "large" }, // by safe lane T2
  // Dire
  { at: [27.9, 22.1], side: "dire", tier: "small" },
  { at: [96, 44.5], side: "dire", tier: "small" },
  { at: [37.1, 28], side: "dire", tier: "medium" },
  { at: [55.9, 24.3], side: "dire", tier: "medium" },
  { at: [67.4, 55.3], side: "dire", tier: "medium" },
  { at: [61.8, 3.3], side: "dire", tier: "medium" },
  { at: [7, 9.5], side: "dire", tier: "medium" },
  { at: [23.7, 27.2], side: "dire", tier: "large" },
  { at: [55.3, 33.9], side: "dire", tier: "large" },
  { at: [93, 50.5], side: "dire", tier: "large" },
  { at: [71.7, 48.4], side: "dire", tier: "ancient" },
  { at: [28, 4.5], side: "dire", tier: "small", evolves: "large" },
  { at: [45.4, 21], side: "dire", tier: "medium", evolves: "ancient" },
  { at: [46, 4], side: "dire", tier: "medium", evolves: "large" },
];

export const TOWERS = Object.keys(POI).filter((k) => /T\d$/.test(k));

/** Things a player walks to. `key` matches a timing in the UI text. */
export type SpotKind = "power" | "bounty" | "roshan" | "tormentor" | "lotus" | "shrine" | "gate" | "outpost";
export const SPOTS: { kind: SpotKind; at: string; side?: Side; when?: "day" | "night" }[] = [
  { kind: "power", at: "runeTop" },
  { kind: "power", at: "runeBot" },
  { kind: "bounty", at: "bountyRad", side: "rad" },
  { kind: "bounty", at: "bountyDire", side: "dire" },
  { kind: "roshan", at: "roshTop", side: "dire", when: "day" },
  { kind: "roshan", at: "roshBot", side: "rad", when: "night" },
  { kind: "tormentor", at: "tormentorSE", side: "rad", when: "day" },
  { kind: "tormentor", at: "tormentorNW", side: "dire", when: "night" },
  { kind: "lotus", at: "lotusTop" },
  { kind: "lotus", at: "lotusBot" },
  { kind: "shrine", at: "shrineRad", side: "rad" },
  { kind: "shrine", at: "shrineDire", side: "dire" },
  { kind: "gate", at: "twinGateTop" },
  { kind: "gate", at: "twinGateBot" },
  { kind: "outpost", at: "outpostRad", side: "rad" },
  { kind: "outpost", at: "outpostDire", side: "dire" },
];

// Lanes and water drawn on every board.
export const LANES = [
  "M13 76 L10.5 69.9 L11.8 55.5 L12.1 40.1 L11.5 21 Q11.5 17 15.5 17 L47 17 L67.9 18.4 L74 21",
  "M20 81 L23.6 83.9 L45.7 86.2 L75.7 85.6 L81 85.6 Q84.5 85.6 84.3 82 L83.3 63.4 L84 48.4 L83.4 32.6 L80 26",
  "M20.4 75.3 L30.1 65.6 L40.7 57.3 L46.5 51.5 L52.4 45.6 L63 37.8 L72.7 28.6",
];
export const RIVER = "M9 28 C22 31 30 37 38 44 S50 55 57 59 S72 70 86 76";
export const STREAMS = [
  "M64 4 C52 2 40 6 28 4 S14 6 8 11", // Dire outer stream, from top T3 to the north-west corner
  "M30 94 C42 92 56 95 70 94 S84 92 90 88", // Radiant outer stream, from bottom T3 to the south-east corner
  "M44 20 C45 14 46 9 46 4", // Dire jungle stream joins the outer one
  "M51 74 C51 80 50 86 50 92", // Radiant jungle stream
];

export function pt(p: string | P): P {
  if (Array.isArray(p)) return p;
  const v = POI[p];
  if (!v) throw new Error(`Unknown map place "${p}"`);
  return v;
}
