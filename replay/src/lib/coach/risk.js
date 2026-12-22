// Death risk: how likely a hero is to die in the next 10 seconds, from where everyone stands.
// The features below are computed the same way for training (bin/risk-features.mjs on pro dossiers,
// model trained by scripts/opendota/riskmodel.py) and for the player's report, so both see one picture.
import { walk } from './winchance.js';

export const RISK_HORIZON = 10; // seconds
export const RISK_FEATURES = [
  'minute', 'hp', 'allies_1200', 'enemies_1200', 'enemies_2500', 'nearest_ally', 'nearest_enemy',
  'own_tower', 'enemy_tower', 'progress', 'own_wards', 'enemy_wards', 'alive_allies', 'alive_enemies', 'level_diff',
];
const MAP_CENTER = 16384;
const HALF = 19134 / 2;
const FAR = 8000;
const WARD_RADIUS = 1600;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// Precomputed per dossier: teams, and levels by minute
export function riskContext(dossier) {
  return {
    team: dossier.players.map((p) => p.team),
    hasBuildings: Array.isArray(dossier.buildings) && dossier.buildings.length > 0,
  };
}

const SEEN_FOR = 10; // seconds an enemy stays "known" after leaving sight

// Did the enemy team of hero j see it at some point in the last seconds before t? Null when the dossier has no sight data.
export function seenLately(dossier, j, t) {
  const turns = dossier.seen?.[j];
  if (!turns) return null;
  // turns: [in, out, in, out, ...]; the last "out" may be missing
  for (let k = 0; k < turns.length; k += 2) {
    if (turns[k] <= t && (turns[k + 1] ?? Infinity) > t - SEEN_FOR) return true;
  }
  return false;
}

// knownOnly: count only enemies (and no enemy wards) the player's team could know about, so nobody is blamed for hidden heroes
export function riskFeatures(dossier, ctx, i, t, knownOnly = false) {
  const at = dossier.track[i][t];
  if (!at) return null;
  const me = ctx.team[i];
  const mates = []; const foes = [];
  let aliveFoes = 0;
  ctx.team.forEach((team, j) => {
    if (j === i) return;
    const p = dossier.track[j][t];
    if (!p) return;
    if (team !== me) aliveFoes += 1;
    if (knownOnly && team !== me && seenLately(dossier, j, t) === false) return;
    (team === me ? mates : foes).push(dist(p, at));
  });
  const within = (list, r) => list.filter((d) => d <= r).length;
  const nearestTower = (team) => {
    if (!ctx.hasBuildings) return NaN;
    let best = FAR;
    for (const b of dossier.buildings) {
      if (b.team === team && b.kind === 'tower' && (b.died === null || b.died > t)) best = Math.min(best, dist([b.x, b.y], at));
    }
    return best;
  };
  const wards = (team) => dossier.wards.filter((w) => w.kind === 'obs' && w.team === team && w.t <= t
    && (w.end === null || w.end > t) && dist([w.x, w.y], at) <= WARD_RADIUS).length;
  const minute = Math.min(dossier.minutes.length - 1, Math.floor(t / 60));
  const row = dossier.minutes[Math.max(0, minute)];
  let level = NaN;
  if (row) {
    const enemyLevels = ctx.team.map((team, j) => (team !== me ? row[j][8] : null)).filter((v) => v !== null);
    level = row[i][8] - enemyLevels.reduce((s, v) => s + v, 0) / enemyLevels.length;
  }
  const along = ((at[0] - MAP_CENTER) + (at[1] - MAP_CENTER)) / 2 / HALF; // -1 Radiant base, +1 Dire base
  return [
    t / 60,
    at.length > 2 ? at[2] : NaN,
    within(mates, 1200), within(foes, 1200), within(foes, 2500),
    Math.min(FAR, ...mates, FAR), Math.min(FAR, ...foes, FAR),
    nearestTower(me), nearestTower(me === 'radiant' ? 'dire' : 'radiant'),
    me === 'radiant' ? along : -along,
    wards(me), knownOnly && dossier.seen ? 0 : wards(me === 'radiant' ? 'dire' : 'radiant'),
    mates.length, aliveFoes, level,
  ];
}

// Did hero i die within the horizon after second t?
export function diesSoon(dossier, i, t) {
  return dossier.deaths.some((d) => d.p === i && d.t > t && d.t <= t + RISK_HORIZON);
}

export const riskOf = (model, x) => walk(model, x);
