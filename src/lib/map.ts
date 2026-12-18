// Patch 7.42 positions in the frame of the map render in public/map/7.42.webp (2000x1891 px source):
// x 0..100, y 0..94.55, 1 unit = 20 px. Camps sit on the render's own camp markers; Dire camps were read
// directly, Radiant ones mirrored through the map's centre (the map is point-symmetric to within a few px).
// Towers and other buildings come from Liquipedia's overlays, mapped onto the render by a fitted transform.
export const MAP_W = 100;
export const MAP_H = 94.55;
type P = [number, number];

export const POI: Record<string, P> = {
  radFountain: [10.3, 83.9], radAncient: [18.5, 76.1], radBase: [21.5, 73.3],
  radTopT1: [16.2, 39.6], radTopT2: [16, 53.3], radTopT3: [14.8, 66.1],
  radMidT1: [42, 55.2], radMidT2: [32.4, 62.5], radMidT3: [23.7, 71],
  radBotT1: [73.4, 80.8], radBotT2: [46.4, 81], radBotT3: [26.5, 78.7],
  direFountain: [85.1, 17.3], direAncient: [76.8, 24.6], direBase: [73.8, 26.9],
  direBotT1: [80.3, 61.1], direBotT2: [81, 47.8], direBotT3: [80.5, 33.8],
  direMidT1: [52.5, 44.9], direMidT2: [62.1, 38.1], direMidT3: [70.8, 30.1],
  direTopT1: [24.7, 19.1], direTopT2: [47.7, 19.5], direTopT3: [66.5, 20.9],
  topMeet: [16.2, 27.9], midMeet: [47.2, 50.1], botMeet: [80.9, 70.6],
  topCorner: [15.7, 19.5], botCorner: [81.4, 80.8],
  runeTop: [40.0, 43.1], runeBot: [54.8, 56.1], river: [47.2, 50.1],
  bountyRad: [51.5, 73.8], bountyDire: [43.0, 27.0],
  roshTop: [32.0, 37.0], roshBot: [64.5, 62.8],
  tormentorSE: [88.2, 81.8], tormentorNW: [9.0, 17.0],
  twinGateBot: [63.0, 93.0], twinGateTop: [34.5, 5.9],
  lotusTop: [10.2, 28.2], lotusBot: [87.2, 75.0],
  shrineRad: [7.0, 45.2], shrineDire: [90.8, 55.5],
  outpostRad: [27.6, 51.2], outpostDire: [65.7, 51.7],
  radJungle: [50.3, 68.4], radPull: [71.9, 74], radTriangle: [27, 46.7], radAncients: [25.1, 50.3],
  direJungle: [48.6, 28.4], direPull: [29.7, 24.1], direTriangle: [70.2, 50.9], direAncients: [69.9, 47.7],
};

export type Side = "rad" | "dire";
export type Tier = "small" | "medium" | "large" | "ancient";
/** `evolves`: river (amphibian) camps upgrade one creep every 5:00 until 30:00, ending at this tier. */
export type Camp = { at: P; side: Side; tier: Tier; evolves?: Tier };

// 14 camps a side: 2 small, 5 medium, 3 large, 1 ancient dry camps + 3 river camps.
export const CAMPS: Camp[] = [
  // Radiant
  { at: [68.8, 75.8], side: "rad", tier: "small" }, // safe lane pull
  { at: [4.0, 57.5], side: "rad", tier: "small" }, // offlane defender's gate (7.41: was medium)
  { at: [40.5, 72.5], side: "rad", tier: "medium" },
  { at: [59.8, 70.5], side: "rad", tier: "medium" },
  { at: [30.8, 44.0], side: "rad", tier: "medium" }, // triangle (7.40: was large)
  { at: [37.3, 91.3], side: "rad", tier: "medium" }, // by bottom T3 (7.40: was large)
  { at: [80.8, 90.8], side: "rad", tier: "medium" }, // old Twin Gate high ground (7.41 ancient → medium, moved in 7.42)
  { at: [72.8, 71.1], side: "rad", tier: "large" }, // safe lane hard pull
  { at: [43.8, 64.5], side: "rad", tier: "large" }, // by mid T1
  { at: [7.0, 51.2], side: "rad", tier: "large" }, // by the Wisdom Shrine
  { at: [26.4, 50.2], side: "rad", tier: "ancient" }, // triangle
  { at: [71.4, 88.7], side: "rad", tier: "small", evolves: "large" },
  { at: [53, 70.2], side: "rad", tier: "medium", evolves: "ancient" }, // by the bounty rune
  { at: [50.3, 84.4], side: "rad", tier: "medium", evolves: "large" }, // by safe lane T2
  // Dire
  { at: [27.5, 24.5], side: "dire", tier: "small" },
  { at: [92.3, 42.8], side: "dire", tier: "small" },
  { at: [36.5, 29.9], side: "dire", tier: "medium" },
  { at: [55.8, 27.8], side: "dire", tier: "medium" },
  { at: [65.5, 56.2], side: "dire", tier: "medium" },
  { at: [59.0, 9.0], side: "dire", tier: "medium" },
  { at: [15.4, 9.6], side: "dire", tier: "medium" },
  { at: [23.4, 29.2], side: "dire", tier: "large" },
  { at: [52.5, 35.8], side: "dire", tier: "large" },
  { at: [89.3, 49.0], side: "dire", tier: "large" },
  { at: [69.9, 50.1], side: "dire", tier: "ancient" },
  { at: [30.6, 8.1], side: "dire", tier: "small", evolves: "large" },
  { at: [46.3, 23], side: "dire", tier: "medium", evolves: "ancient" },
  { at: [46.8, 7.9], side: "dire", tier: "medium", evolves: "large" },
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

export function pt(p: string | P): P {
  if (Array.isArray(p)) return p;
  const v = POI[p];
  if (!v) throw new Error(`Unknown map place "${p}"`);
  return v;
}
