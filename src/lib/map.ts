// Schematic board, 0..100 both axes, y down. We are always Radiant (bottom-left).
// Not to scale: positions are simplified so ideas read clearly.
export const POI: Record<string, [number, number]> = {
  radFountain: [5, 95], radAncient: [15, 85], radBase: [19, 81],
  radTopT1: [8, 42], radTopT2: [8, 58], radTopT3: [10, 74],
  radMidT1: [39, 61], radMidT2: [31, 69], radMidT3: [23, 77],
  radBotT1: [60, 92], radBotT2: [42, 92], radBotT3: [26, 90],
  direFountain: [95, 5], direAncient: [85, 15], direBase: [81, 19],
  direBotT1: [92, 58], direBotT2: [92, 42], direBotT3: [90, 26],
  direMidT1: [61, 39], direMidT2: [69, 31], direMidT3: [77, 23],
  direTopT1: [40, 8], direTopT2: [58, 8], direTopT3: [74, 10],
  topMeet: [8, 22], midMeet: [50, 50], botMeet: [78, 92],
  topCorner: [8, 8], botCorner: [92, 92],
  runeTop: [38, 42], runeBot: [60, 66], river: [50, 52],
  roshTop: [27, 31], roshBot: [73, 73],
  tormentorSE: [82, 82], tormentorNW: [18, 18],
  lotusTop: [17, 30], lotusBot: [83, 70],
  shrineRad: [30, 54], shrineDire: [70, 46],
  radJungle: [48, 80], radPull: [55, 84], radTriangle: [24, 50], radAncients: [36, 74],
  direJungle: [52, 20], direPull: [45, 16], direTriangle: [76, 50], direAncients: [64, 26],
};

export function pt(p: string | [number, number]): [number, number] {
  if (Array.isArray(p)) return p;
  const v = POI[p];
  if (!v) throw new Error(`Unknown map place "${p}"`);
  return v;
}
