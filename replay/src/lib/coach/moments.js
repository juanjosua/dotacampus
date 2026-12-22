// One decision at a time: what a player's team could know shortly before a death, and what happened after.
// The two are kept apart, so advice about the decision never leans on enemies nobody could see.
import analyze, { clock } from './analyze.js';
import { MINUTE_FIELDS } from './extract.js';
import { seenLately } from './risk.js';
import { heroesByName, itemsByName } from '../definitions/index.js';

const F = Object.fromEntries(MINUTE_FIELDS.map((k, i) => [k, i]));
export const DECIDE_BEFORE = 10; // seconds before the death at which there was still a choice
const NEAR = 2500;
const CLOSE = 1200;
const AFTER = 30;
const MAP_CENTER = 16384;
const RIVER = 1800; // half width of the strip called "near the river"

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const heroName = (npc) => heroesByName[npc]?.localized_name || npc.replace('npc_dota_hero_', '').replace(/_/g, ' ');
const itemName = (key) => itemsByName[key]?.dname || key.replace(/_/g, ' ');

// Seconds since the enemy team last saw hero j (0: in sight now), null when never
function unseenFor(dossier, j, t) {
  const turns = dossier.seen[j];
  let last = null;
  for (let k = 0; k < turns.length && turns[k] <= t; k += 2) last = turns[k + 1] === undefined || turns[k + 1] > t ? t : turns[k + 1];
  return last === null ? null : t - last;
}

function place(at, team) {
  const side = ((at[0] - MAP_CENTER) + (at[1] - MAP_CENTER)) * (team === 'radiant' ? 1 : -1);
  if (Math.abs(side) / Math.SQRT2 < RIVER) return 'near the river line';
  return side > 0 ? 'enemy half' : 'own half';
}

// What the known facts pointed to, strongest first: worked out here so the writer explains it instead of guessing
function signals({ hp, place: where, ward, allies, seen, missing }) {
  const s = [];
  const count = (n, word) => `${n} ${n === 1 ? word : word === 'enemy' ? 'enemies' : 'allies'}`;
  if (seen.length > allies.length + 1) s.push(`outnumbered: ${count(seen.length, 'enemy')} seen near you, ${count(allies.length, 'ally')} near you`);
  if (hp < 50 && seen.length) s.push(`low health (${hp}%) with ${count(seen.length, 'enemy')} seen near you`);
  if (where !== 'own half' && missing.length >= 2) s.push(`${count(missing.length, 'enemy')} missing from the map while you were ${where === 'enemy half' ? 'on the enemy half' : where}`);
  if (where === 'enemy half' && !allies.some((a) => a.distance === 'close')) s.push('no ally close to you on the enemy half');
  if (where !== 'own half' && !ward && missing.length) s.push('no ward of your team nearby');
  return s;
}

// [{t, before, after, judged}] for every death of the player with enough data, worst first; [] without sight data
export default function moments(dossier, bench, slot) {
  if (!dossier.seen) return [];
  const report = analyze(dossier, bench, slot);
  const { team } = dossier.players[slot];
  const others = dossier.players.map((p, i) => i).filter((i) => i !== slot);
  const mates = others.filter((i) => dossier.players[i].team === team);
  const foes = others.filter((i) => dossier.players[i].team !== team);
  const out = [];
  for (const d of report.deaths) {
    const t = d.t - DECIDE_BEFORE;
    const me = t > 0 && dossier.track[slot][t];
    if (!me) continue;
    const row = dossier.minutes[Math.min(dossier.minutes.length - 1, Math.floor(t / 60))];
    const here = (i) => dossier.track[i][t];
    const near = (list) => list.filter((i) => here(i) && dist(here(i), me) <= NEAR)
      .map((i) => ({ hero: heroName(dossier.players[i].hero), distance: dist(here(i), me) <= CLOSE ? 'close' : 'a few seconds away', hp: `${here(i)[2]}%` }));
    const knownFoes = foes.filter((i) => here(i) && seenLately(dossier, i, t));
    const missing = foes.filter((i) => here(i) && !seenLately(dossier, i, t));
    const lead = row.reduce((s, r, i) => s + (dossier.players[i].team === team ? r[F.nw] : -r[F.nw]), 0);
    const [allies, seen] = [near(mates), near(knownFoes)];
    const ward = dossier.wards.some((w) => w.kind === 'obs' && w.team === team && w.t <= t && (w.end === null || w.end > t) && dist([w.x, w.y], me) <= 1600);
    const fell = (side) => dossier.deaths.filter((x) => x !== d && x.p !== slot && x.t > t && x.t <= d.t + AFTER && (dossier.players[x.p].team === team) === side).length;
    const lost = (side) => (dossier.buildings || []).filter((b) => b.died !== null && b.kind !== 'fort' && b.died > d.t && b.died <= d.t + AFTER && (b.team === team) === side).length;
    const reasons = {
      ALONE: 'at the death no teammate was close', NO_VISION: 'at the death no ward of the team covered the spot',
      ENEMY_HALF: 'the death was on the enemy half', HIGH_RISK: 'in the seconds before, the known positions already looked worse than most pro deaths',
    };
    out.push({
      t: d.t,
      before: {
        hero: heroName(dossier.players[slot].hero), role: report.player.role, time: clock(t), seconds_before_death: DECIDE_BEFORE,
        level: row[slot][F.lvl], hp: `${me[2]}%`, place: place(me, team), ward_nearby: ward,
        allies_near: allies, enemies_seen_near: seen,
        enemies_missing: missing.map((i) => {
          const s = unseenFor(dossier, i, t);
          return { hero: heroName(dossier.players[i].hero), unseen_for: s === null ? 'not seen yet' : `${s} seconds` };
        }),
        team_net_worth: Math.abs(lead) < 1000 ? 'even' : `${Math.abs(Math.round(lead / 100) * 100)} ${lead > 0 ? 'ahead' : 'behind'}`,
        danger_signals: signals({ hp: me[2], place: place(me, team), ward, allies, seen, missing }),
      },
      after: {
        died_after_seconds: DECIDE_BEFORE,
        teammates_lost: fell(true), enemies_killed: fell(false), buildings_lost: lost(true), buildings_taken: lost(false),
        unused_save_items: d.unused.map(itemName),
      },
      judged: { avoidable: d.avoidable, why: d.reasons.filter((x) => reasons[x]).map((x) => reasons[x]) },
    });
  }
  // An avoidable death with no sign 10 seconds before teaches nothing about that moment
  return out.filter((m) => m.before.danger_signals.length || !m.judged.avoidable).sort((a, b) => b.judged.avoidable - a.judged.avoidable || a.t - b.t);
}
