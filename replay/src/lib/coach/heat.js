// Grid shared by the pro heat maps (bin/pro-heat.mjs) and the report's movement comparison
export const GRID = 32;
export const MAP_CENTER = 16384;
export const MAP_SIZE = 19134;
export const PHASES = [[0, 10], [10, 20], [20, 30], [30, 999]];
export const PHASE_LABELS = ['0–10 min', '10–20 min', '20–30 min', '30+ min'];

// Dire players are turned 180 degrees so every track reads as if played from Radiant (bottom left)
export const radiantSide = ([x, y], team) => (team === 'dire' ? [2 * MAP_CENTER - x, 2 * MAP_CENTER - y] : [x, y]);

export function cellOf([x, y]) {
  const fx = Math.floor(((x - MAP_CENTER) / MAP_SIZE + 0.5) * GRID);
  const fy = Math.floor(((y - MAP_CENTER) / MAP_SIZE + 0.5) * GRID);
  const cx = Math.max(0, Math.min(GRID - 1, fx));
  const cy = Math.max(0, Math.min(GRID - 1, fy));
  return cy * GRID + cx; // row 0 is the bottom of the map
}

// Share of the player's alive seconds of each phase spent in cells pros use (>= 3 per mille there)
export function movementMatch(track, team, heat) {
  return PHASES.map(([a, b], phase) => {
    let alive = 0; let onPro = 0; const samples = [];
    for (let t = a * 60; t < Math.min(b * 60, track.length); t++) {
      const pos = track[t];
      if (!pos) continue;
      const p = radiantSide(pos, team);
      alive += 1;
      if (heat.phases[phase][cellOf(p)] >= 3) onPro += 1;
      if (t % 10 === 0) samples.push(p);
    }
    return { pct: alive ? Math.round((onPro / alive) * 100) : null, samples };
  });
}
