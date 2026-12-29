// Turns a Match Dossier (extract.js) plus pro benchmarks into the coach report for one player.
// Pure function: no DOM, no network, so it runs and is tested in Node too.
import { MINUTE_FIELDS } from './extract.js';
import { heroesByName, itemsByName } from '../definitions/index.js';
import teamplay from './teamplay.js';
import winCurve from './winchance.js';
import suggestItems from './itemsuggest.js';
import { riskContext, riskFeatures, riskOf, seenLately } from './risk.js';
import { movementMatch } from './heat.js';

const F = Object.fromEntries(MINUTE_FIELDS.map((k, i) => [k, i]));
const OBS_RADIUS = 1600;
const ALONE_RADIUS = 1200;
const MAP_CENTER = 16384;
// Heroes whose kit leans on invisibility, so detection is a must-buy against them
const INVIS_HEROES = new Set([
  'riki', 'bounty_hunter', 'clinkz', 'nyx_assassin', 'weaver', 'templar_assassin',
  'mirana', 'invoker', 'sand_king', 'treant', 'broodmother', 'slark',
]);
const SAVE_ITEMS = new Set(['black_king_bar', 'force_staff', 'hurricane_pike', 'glimmer_cape', 'ghost', 'cyclone', 'wind_waker',
  'manta', 'satanic', 'lotus_orb', 'blink', 'overwhelming_blink', 'swift_blink', 'arcane_blink', 'blade_mail', 'pipe', 'crimson_guard']);
const DETECTION = new Set(['dust', 'ward_sentry', 'ward_dispenser', 'gem', 'necronomicon']);

// A player buys one of these, so the others are no missing or late items
const FIRST_BOOTS = new Set(['phase_boots', 'power_treads', 'arcane_boots', 'tranquil_boots']);

// Medians of 5,140 tournament player-games on 7.42 (bin/pro-reports.mjs): deaths and observers per 10 minutes, avoidable deaths,
// % of alive time in danger, share of the team's kills
const PRO = {
  core: { deaths: 1.1, avoidable: 1, danger: 8, kp: 0.6 },
  support: { deaths: 1.9, avoidable: 2, danger: 12, kp: 0.65, obs: 2.1 },
};

// Used up the moment they are bought, so they may never show in the inventory: not seen does not mean not bought
const CONSUMED = new Set(['aghanims_shard', 'ultimate_scepter_2', 'moon_shard']);

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : word.endsWith('o') ? 'es' : 's'}`;
const itemLabel = (key) => itemsByName[key]?.dname || key.replace(/_/g, ' ');
const npcId = (hero) => (hero || '').replace('npc_dota_hero_', '');
export const heroLabel = (id) => heroesByName[`npc_dota_hero_${id}`]?.localized_name || id.replace(/_/g, ' ');
const clamp = (v, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const ratioScore = (r) => clamp(Math.round(80 * r + 5));
export const letter = (s) => (s >= 90 ? 'S' : s >= 80 ? 'A' : s >= 65 ? 'B' : s >= 50 ? 'C' : s >= 35 ? 'D' : 'F');
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const clock = (t) => `${t < 0 ? '-' : ''}${Math.floor(Math.abs(t) / 60)}:${String(Math.abs(t) % 60).padStart(2, '0')}`;

export const RULES = {
  DEATH_NO_VISION: 'Before you walk away from your towers, check the minimap for a ward of yours where you are going. No ward, no walk.',
  DEATH_ALONE: 'Never go where no teammate can reach you while enemy heroes are missing from the minimap.',
  CS_BEHIND: 'For the first 10 minutes, say every last hit out loud and aim for 6 per minute.',
  XP_BEHIND: 'Stay in range of dying enemy creeps for XP even when you cannot last hit them.',
  LATE_CORE_ITEM: 'Plan your next core item at the fountain, and buy its parts first every time you have gold.',
  FEW_WARDS: 'Buy an observer ward every time one is in stock and place it before the next rune.',
  LOW_KP: 'When your team starts a fight on the minimap, drop the wave and walk there.',
  MISSED_DETECTION: 'When the enemy picks an invisible hero, carry dust or a sentry from the first fight on.',
  DEATH_LOST_FIGHT: 'If the enemies near you outnumber your allies, back off before the first spell lands.',
  UNUSED_SAVE_ITEM: 'When you are jumped, press your save item first and think after.',
  OFF_PRO_MAP: 'Before the game, look at where pros on your hero stand in the first 10 minutes, and play from those spots.',
};

function roleOf(dossier, slot) {
  const m = dossier.minutes[Math.min(10, dossier.minutes.length - 1)];
  const team = dossier.players[slot].team;
  const mates = dossier.players.map((p, i) => i).filter((i) => dossier.players[i].team === team);
  const rank = mates.sort((a, b) => m[b][F.nw] - m[a][F.nw]).indexOf(slot) + 1;
  return { rank, role: rank <= 3 ? 'core' : 'support' };
}

function benchFor(bench, hero, role) {
  const h = bench.heroes[npcId(hero)];
  if (h?.[role]) return { ...h[role], source: 'hero' };
  return { ...bench.roles[role], source: 'role' };
}

// Pro item timings for this hero: the build position that matches the player's farm rank
function proItems(bench, hero, rank) {
  const byPos = bench.items[npcId(hero)] || {};
  const positions = Object.keys(byPos);
  if (!positions.length) return [];
  const pos = positions.includes(String(rank)) ? String(rank)
    : positions.sort((a, b) => Math.abs(a - rank) - Math.abs(b - rank))[0];
  return byPos[pos];
}

const valueAt = (dossier, slot, minute, field) => dossier.minutes[minute]?.[slot]?.[F[field]];

function compareRow(label, you, pro, unit = '') {
  return { label, you, pro, unit, ratio: pro ? you / pro : null };
}

export default function analyze(dossier, bench, slot, heat = null) {
  const me = dossier.players[slot];
  const hero = npcId(me.hero);
  const { rank, role } = roleOf(dossier, slot);
  const pro = benchFor(bench, me.hero, role);
  const lastMin = dossier.minutes.length - 1;
  const final = dossier.final || dossier.minutes[lastMin]; // older dossiers stop at the last full minute
  const end = (field) => final[slot][F[field]];
  const mates = dossier.players.map((p, i) => i).filter((i) => i !== slot && dossier.players[i].team === me.team);
  const enemies = dossier.players.map((p, i) => i).filter((i) => dossier.players[i].team !== me.team);
  const won = dossier.winner ? dossier.winner === me.team : null;
  const mistakes = [];
  const at = (m, field) => valueAt(dossier, slot, m, field);
  const proAt = (key, m) => pro[key]?.[m]?.[1];
  const cmpMin = (m) => Math.min(m, lastMin, (pro.gold?.length || 1) - 1);

  // ---- Farming and experience
  const m10 = cmpMin(10);
  const m20 = cmpMin(20);
  const farmRows = [
    compareRow(`Last hits at ${m10}:00`, at(m10, 'lh'), proAt('lh', m10)),
    compareRow(`Gold earned at ${m10}:00`, at(m10, 'gold'), proAt('gold', m10)),
  ];
  if (m20 > m10) {
    farmRows.push(compareRow(`Last hits at ${m20}:00`, at(m20, 'lh'), proAt('lh', m20)));
    farmRows.push(compareRow(`Gold earned at ${m20}:00`, at(m20, 'gold'), proAt('gold', m20)));
  }
  const xpRows = [compareRow(`XP at ${m10}:00`, at(m10, 'xp'), proAt('xp', m10))];
  if (m20 > m10) xpRows.push(compareRow(`XP at ${m20}:00`, at(m20, 'xp'), proAt('xp', m20)));
  const avgRatio = (rows) => {
    const rs = rows.filter((r) => r.ratio !== null && Number.isFinite(r.ratio)).map((r) => r.ratio);
    return rs.length ? rs.reduce((a, b) => a + b, 0) / rs.length : 1;
  };

  const lhRatio = farmRows[0].ratio;
  if (role === 'core' && lhRatio !== null && lhRatio < 0.7) {
    mistakes.push({
      tag: 'CS_BEHIND', t: m10 * 60, severity: lhRatio < 0.5 ? 3 : 2,
      title: `Only ${plural(farmRows[0].you, 'last hit')} at ${m10}:00`,
      detail: `Pros ${pro.source === 'hero' ? `on ${heroLabel(hero)}` : 'in this role'} have ${farmRows[0].pro} by then. Missing last hits in lane slows every item after.`,
      fix: 'Watch the creep health bars instead of the enemy hero, and walk to the wave before it reaches your tower.',
    });
  }
  if (xpRows[0].ratio !== null && xpRows[0].ratio < 0.7) {
    mistakes.push({
      tag: 'XP_BEHIND', t: m10 * 60, severity: 2,
      title: `XP at ${m10}:00 is ${Math.round(xpRows[0].ratio * 100)}% of pro level`,
      detail: 'Low XP means your spells come later and you lose fights you should win.',
      fix: 'Soak XP from every wave nearby, and do not spend minutes walking between lanes without a purpose.',
    });
  }

  // ---- Deaths
  const myWards = dossier.wards.filter((w) => w.team === me.team);
  // Death risk from the pro-trained model: chance of dying within 10 s at each second, from what the player's team could know
  const rctx = bench.risk ? riskContext(dossier) : null;
  const riskAt = (t) => {
    if (!rctx || t < 0) return null;
    const x = riskFeatures(dossier, rctx, slot, t, true);
    return x ? riskOf(bench.risk, x) : null;
  };
  const deaths = dossier.deaths.filter((d) => d.p === slot).map((d) => {
    const pos = [d.x, d.y];
    const reasons = [];
    const seen = myWards.some((w) => w.kind === 'obs' && w.t <= d.t && (w.end === null || w.end >= d.t)
      && dist([w.x, w.y], pos) <= OBS_RADIUS);
    if (!seen) reasons.push('NO_VISION');
    const before = Math.max(0, d.t - 3);
    const alone = !mates.some((i) => {
      const p = dossier.track[i][before];
      return p && dist(p, pos) <= ALONE_RADIUS;
    });
    if (alone) reasons.push('ALONE');
    const side = (d.x - MAP_CENTER) + (d.y - MAP_CENTER);
    const forward = me.team === 'radiant' ? side > 0 : side < 0;
    if (forward) reasons.push('ENEMY_HALF');
    // Save items that were ready (no cooldown) when the hero died
    const unused = (d.inv || []).filter(([item, cd]) => SAVE_ITEMS.has(item) && cd === 0).map(([item]) => item);
    if (unused.length) reasons.push('UNUSED_ITEM');
    // Living enemies nobody on the team had seen for 10 seconds, 5 seconds before the death
    const checkAt = Math.max(0, d.t - 5);
    const missing = dossier.seen
      ? enemies.filter((i) => dossier.track[i][checkAt] && !seenLately(dossier, i, checkAt)).length : null;
    let risk = null;
    // Alone on the enemy half, and either blind or still in the laning/mid game: a gank you could have seen coming
    let avoidable = alone && forward && (!seen || d.t < 20 * 60);
    if (rctx) {
      // How dangerous the spot already was 5 to 15 s before, counting only enemies the team could know about: above the pros' 80th percentile is exposure pros rarely take
      const r = [];
      for (let t = d.t - 15; t <= d.t - 5; t++) { const v = riskAt(t); if (v !== null) r.push(v); }
      risk = r.length ? r.reduce((a, b) => a + b, 0) / r.length : null;
      // ...or a fight you stayed in although it already looked lost from the positions
      if (risk !== null && risk >= bench.risk.avoidable) { avoidable = true; reasons.push('HIGH_RISK'); }
    }
    return { ...d, reasons, avoidable, risk: risk === null ? null : Math.round(risk * 100), missing, unused };
  });
  for (const d of deaths.filter((x) => x.avoidable)) {
    const tag = d.reasons.includes('HIGH_RISK') && !d.reasons.includes('ALONE') ? 'DEATH_LOST_FIGHT'
      : d.reasons.includes('NO_VISION') ? 'DEATH_NO_VISION' : 'DEATH_ALONE';
    mistakes.push({
      tag, t: d.t, severity: d.t < 20 * 60 ? 3 : 2,
      title: `Avoidable death at ${clock(d.t)}`,
      detail: [
        d.reasons.includes('NO_VISION') && 'no ward of your team covered the spot',
        d.reasons.includes('ALONE') && 'no teammate was within reach',
        d.reasons.includes('ENEMY_HALF') && 'you were on the enemy half of the map',
        d.missing >= 2 && `${d.missing} living enemies had been out of sight for 10 seconds or more`,
        d.reasons.includes('HIGH_RISK') && `5 to 15 seconds before, the pro-trained model already gave you a ${d.risk}% chance to die, riskier than 4 of 5 pro deaths`,
        d.unused.length && `${d.unused.map(itemLabel).join(' and ')} was ready and unused`,
      ].filter(Boolean).join(', ').replace(/^./, (c) => c.toUpperCase()) + '.',
      fix: tag === 'DEATH_LOST_FIGHT'
        ? 'When more enemies than allies are around you and your HP drops, walk out before the fight is decided.'
        : tag === 'DEATH_NO_VISION'
        ? 'Only farm or walk where your team has a ward, or where you can see the enemy heroes on the minimap.'
        : 'Move with a teammate or stay near your towers until you know where the enemy heroes are.',
    });
  }
  // Deaths that were not avoidable but still had a save item ready
  for (const d of deaths.filter((x) => !x.avoidable && x.unused.length)) {
    mistakes.push({
      tag: 'UNUSED_SAVE_ITEM', t: d.t, severity: 1,
      title: `Died at ${clock(d.t)} with ${d.unused.map(itemLabel).join(' and ')} ready`,
      detail: 'The item had no cooldown when you died, so it was never used in that fight.',
      fix: 'Put save items on keys you can reach without looking, and press them as soon as you are jumped.',
    });
  }
  // Share of alive seconds in spots the model rates riskier than 90% of pro seconds
  let danger = null;
  if (rctx) {
    let alive = 0; let risky = 0;
    for (let t = 0; t < dossier.track[slot].length; t += 3) {
      const v = riskAt(t);
      if (v === null) continue;
      alive += 1;
      if (v >= bench.risk.pro_pct['90']) risky += 1;
    }
    danger = alive ? Math.round((100 * risky) / alive) : null;
  }
  const minutesPlayed = Math.max(1, dossier.duration / 60);
  const deathsPer10 = (deaths.length / minutesPlayed) * 10;
  const survivalScore = clamp(Math.round(100 - 30 * Math.max(0, deathsPer10 - PRO[role].deaths)
    - 8 * deaths.filter((d) => d.avoidable).length));

  // ---- Fighting
  const teamKills = final.reduce((s, row, i) => (
    dossier.players[i].team === me.team ? s + row[F.k] : s), 0);
  const kp = teamKills ? (end('k') + end('a')) / teamKills : 0;
  const proKp = PRO[role].kp;
  if (dossier.duration > 15 * 60 && teamKills >= 8 && kp < 0.4) {
    mistakes.push({
      tag: 'LOW_KP', t: lastMin * 60, severity: 2,
      title: `You took part in ${Math.round(kp * 100)}% of your team's kills`,
      detail: `Pros in this role are in about ${Math.round(proKp * 100)}%. Your team fought without you.`,
      fix: 'Check the minimap every few seconds; when allies group up, join them or push the opposite lane on purpose.',
    });
  }

  // ---- Items
  const myItems = dossier.items.filter((i) => i.p === slot);
  const firstBuy = new Map();
  for (const it of myItems) if (!firstBuy.has(it.item)) firstBuy.set(it.item, it.t);
  const allRows = proItems(bench, me.hero, rank).map(([key, proMin]) => {
    const t = firstBuy.get(key);
    return { key, proMin, t: t ?? null, late: t != null ? t / 60 - proMin : null };
  });
  // Only the pair the player bought first counts (none when pros on this hero do not buy that one); without any, the pair pros get first
  const myBoots = [...FIRST_BOOTS].filter((k) => firstBuy.has(k)).sort((a, b) => firstBuy.get(a) - firstBuy.get(b))[0];
  const bootsRow = allRows.filter((r) => (myBoots ? r.key === myBoots : FIRST_BOOTS.has(r.key))).sort((a, b) => a.proMin - b.proMin)[0];
  // A part bought together with the rest of its item never shows on its own
  const had = new Set();
  const addItem = (key) => { if (!had.has(key)) { had.add(key); (itemsByName[key]?.components || []).forEach(addItem); } };
  [...firstBuy.keys()].forEach(addItem);
  const itemRows = allRows.filter((r) => (r.t !== null || !(CONSUMED.has(r.key) || had.has(r.key)))
    && (!FIRST_BOOTS.has(r.key) || r === bootsRow));
  const bought = itemRows.filter((r) => r.t !== null);
  for (const r of bought.filter((x) => x.late > 5).slice(0, 3)) {
    mistakes.push({
      tag: 'LATE_CORE_ITEM', t: r.t, severity: r.late > 10 ? 2 : 1,
      title: `${itemLabel(r.key)} came ${Math.round(r.late)} minutes after the pro timing`,
      detail: `Pros finish it around ${r.proMin}:00; you had it at ${clock(r.t)}.`,
      fix: role === 'support'
        ? 'After wards, spend your gold on this item before any other, and skip fights you cannot win.'
        : 'Cut fights you cannot win and farm the safe lane and jungle camps between waves.',
    });
  }
  const avgLate = bought.length ? bought.reduce((s, r) => s + Math.max(0, r.late), 0) / bought.length : 0;
  const itemScore = bought.length ? clamp(Math.round(95 - 6 * avgLate)) : null;

  const missed = [];
  const enemyInvis = enemies.map((i) => npcId(dossier.players[i].hero)).filter((h) => INVIS_HEROES.has(h));
  const teamBought = dossier.items.filter((i) => dossier.players[i.p].team === me.team);
  if (enemyInvis.length && !teamBought.some((i) => DETECTION.has(i.item))) {
    missed.push({ key: 'dust', reason: `Enemy ${enemyInvis.map(heroLabel).join(' and ')} can go invisible; your team never bought detection.` });
    mistakes.push({
      tag: 'MISSED_DETECTION', t: 10 * 60, severity: 2,
      title: 'No detection against invisible enemies',
      detail: missed[0].reason,
      fix: 'Carry Dust of Appearance or a Sentry Ward once the invisible hero has their spell.',
    });
  }

  // Items pros on this hero nearly always buy against this lineup, which the player never bought
  if (bench.items_model) {
    const detectionCovered = missed.length > 0 || teamBought.some((i) => DETECTION.has(i.item));
    const ids = (side) => dossier.players.filter((p, i) => i !== slot && (p.team === me.team) === side).map((p) => npcId(p.hero));
    for (const s of suggestItems(bench.items_model, npcId(me.hero), ids(false), ids(true), dossier.duration / 60)) {
      if (s.p < 0.6 || had.has(s.key) || (DETECTION.has(s.key) && detectionCovered)) continue;
      const pct = Math.round(s.p * 100);
      const why = s.because.length ? `; ${s.because.map(heroLabel).join(' and ')} make it more likely` : '';
      missed.push({ key: s.key, pct, reason: `Pros on ${heroLabel(npcId(me.hero))} buy it in about ${pct}% of games against this lineup${why}.` });
      if (missed.length >= 4) break;
    }
  }

  // ---- Vision
  const myObs = dossier.wards.filter((w) => w.p === slot && w.kind === 'obs');
  const mySen = dossier.wards.filter((w) => w.p === slot && w.kind === 'sen');
  const obsPer10 = (myObs.length / minutesPlayed) * 10;
  const proObsPer10 = PRO.support.obs;
  if (role === 'support' && obsPer10 < 1) { // 9 of 10 pro supports place more
    mistakes.push({
      tag: 'FEW_WARDS', t: lastMin * 60, severity: 2,
      title: `${plural(myObs.length, 'observer ward')} in ${Math.round(minutesPlayed)} minutes`,
      detail: `Pro supports place about ${proObsPer10} per 10 minutes; you placed ${obsPer10.toFixed(1)}.`,
      fix: 'Buy wards on every restock and put them where your cores farm next.',
    });
  }

  // ---- Movement against pro heat maps (only with enough pro games on this hero)
  const movement = heat && heat.games >= 3 ? movementMatch(dossier.track[slot], me.team, heat) : null;
  if (movement && movement[0].pct !== null && movement[0].pct < 50) {
    mistakes.push({
      tag: 'OFF_PRO_MAP', t: 0, severity: movement[0].pct < 30 ? 2 : 1,
      title: `Only ${movement[0].pct}% of your first 10 minutes were where pros play this hero`,
      detail: `Pros and top-ranked players on this hero (${heat.games} recent games) spend their laning stage in other places; see the movement maps.`,
      fix: 'Copy the pro laning spots: the lane they pick and where they stand between waves.',
    });
  }

  // ---- Areas and grade
  const areas = [
    { key: 'farm', label: 'Farming', score: ratioScore(avgRatio(farmRows)), rows: farmRows, weight: role === 'core' ? 3 : 1 },
    { key: 'xp', label: 'Experience', score: ratioScore(avgRatio(xpRows)), rows: xpRows, weight: 2 },
    {
      key: 'survival', label: 'Survival', score: survivalScore, weight: 3,
      rows: [compareRow('Deaths', deaths.length, null), compareRow('Avoidable deaths', deaths.filter((d) => d.avoidable).length, PRO[role].avoidable),
        compareRow('Deaths per 10 min', +deathsPer10.toFixed(1), PRO[role].deaths),
        ...(danger !== null ? [compareRow('Time in danger', danger, PRO[role].danger, '%')] : [])],
    },
    {
      key: 'fight', label: 'Fighting', score: ratioScore(kp / proKp), weight: 2,
      rows: [compareRow('Kill participation', Math.round(kp * 100), Math.round(proKp * 100), '%'),
        compareRow('Kills / assists', `${end('k')} / ${end('a')}`, null)],
    },
  ];
  if (itemScore !== null) {
    areas.push({
      key: 'items', label: 'Items', score: itemScore, weight: role === 'core' ? 2 : 1,
      rows: bought.map((r) => compareRow(itemLabel(r.key), clock(r.t), `${r.proMin}:00`)),
    });
  }
  if (role === 'support') areas.push({
    key: 'vision', label: 'Vision', score: ratioScore(obsPer10 / proObsPer10), weight: 3,
    rows: [compareRow('Observer wards', myObs.length, null), compareRow('Sentry wards', mySen.length, null),
      compareRow('Observers per 10 min', +obsPer10.toFixed(1), proObsPer10)],
  });
  for (const a of areas) a.letter = letter(a.score);
  const totalWeight = areas.reduce((s, a) => s + a.weight, 0);
  const score = Math.round(areas.reduce((s, a) => s + a.score * a.weight, 0) / totalWeight);

  mistakes.sort((a, b) => b.severity - a.severity || a.t - b.t);
  const biggest = mistakes[0] || null;

  // ---- Story
  const teamNw = (m, team) => dossier.minutes[m].reduce((s, row, i) => (dossier.players[i].team === team ? s + row[F.nw] : s), 0);
  const enemyTeam = me.team === 'radiant' ? 'dire' : 'radiant';
  const lead = (m) => teamNw(m, me.team) - teamNw(m, enemyTeam);
  const leadText = (m) => {
    const l = lead(m);
    return Math.abs(l) < 1000 ? 'the game was even' : `your team was ${l > 0 ? 'ahead' : 'behind'} by ${Math.abs(Math.round(l / 100) * 100)} net worth`;
  };
  const story = [];
  story.push(`Laning (0–${m10}:00): ${plural(at(m10, 'lh'), 'last hit')} and level ${at(m10, 'lvl')} on ${heroLabel(hero)}; ${leadText(m10)}.`);
  if (lastMin >= 20) story.push(`Mid game (10–20:00): you reached ${at(20, 'gold')} gold earned, with ${plural(at(20, 'k'), 'kill')} and ${plural(at(20, 'd'), 'death')}; ${leadText(20)}.`);
  if (lastMin > 20) story.push(`Late game (20:00–${clock(dossier.duration)}): you ended ${end('k')}/${end('d')}/${end('a')} and ${won === null ? 'the result is unknown' : won ? 'your team won' : 'your team lost'}.`);

  // ---- Win chance per minute (pro model: leads, buildings, Aegis) and the swings that decided it
  let win = null;
  if (bench.win?.trees?.length) {
    const curve = winCurve(dossier, me.team, bench.win);
    const turns = [];
    for (let m = 2; m < curve.length; m++) {
      const swing = curve[m] - curve[m - 2];
      if (Math.abs(swing) < 15) continue;
      const prev = turns[turns.length - 1];
      if (prev && m - prev.m <= 3) {
        if (Math.abs(swing) > Math.abs(prev.swing)) turns[turns.length - 1] = { m, swing };
        continue;
      }
      turns.push({ m, swing });
    }
    win = {
      curve,
      turns: turns.map(({ m, swing }) => {
        const inWindow = dossier.deaths.filter((d) => d.t > (m - 2) * 60 && d.t <= m * 60);
        const ours = inWindow.filter((d) => dossier.players[d.p].team === me.team).length;
        const fell = (b) => b.died !== null && b.died > (m - 2) * 60 && b.died <= m * 60 && b.kind !== 'fort';
        const ourBuildings = (dossier.buildings || []).filter((b) => fell(b) && b.team === me.team).length;
        const theirBuildings = (dossier.buildings || []).filter((b) => fell(b) && b.team !== me.team).length;
        const aegis = dossier.items.find((it) => it.item === 'aegis' && it.t > (m - 2) * 60 && it.t <= m * 60);
        return {
          t: (m - 2) * 60, end: m * 60, from: curve[m - 2], to: curve[m], swing, ours, theirs: inWindow.length - ours,
          ourBuildings, theirBuildings, aegis: aegis ? (dossier.players[aegis.p].team === me.team ? 'yours' : 'theirs') : null,
        };
      }),
    };
    for (const tp of win.turns.slice(0, 3)) {
      // Only blame kills when they point the same way as the swing; otherwise it was farm and objectives
      const kills = (tp.swing < 0 && tp.ours > tp.theirs) || (tp.swing > 0 && tp.theirs > tp.ours);
      const parts = [];
      if (kills) {
        parts.push(tp.ours === 0 ? `the enemy lost ${plural(tp.theirs, 'hero')}`
          : tp.theirs === 0 ? `your team lost ${plural(tp.ours, 'hero')}`
            : `your team lost ${plural(tp.ours, 'hero')} and the enemy ${tp.theirs}`);
      }
      if (tp.ourBuildings) parts.push(`you lost ${tp.ourBuildings} building${tp.ourBuildings > 1 ? 's' : ''}`);
      if (tp.theirBuildings) parts.push(`you took ${tp.theirBuildings} building${tp.theirBuildings > 1 ? 's' : ''}`);
      if (tp.aegis) parts.push(tp.aegis === 'yours' ? 'your team took Roshan' : 'the enemy took Roshan');
      const what = parts.length ? parts.join(', ') : `${tp.swing < 0 ? 'the enemy' : 'your team'} pulled ahead in farm`;
      story.push(`Turning point, ${clock(tp.t)}–${clock(tp.end)}: ${what}, and your team's win chance went from ${tp.from}% to ${tp.to}%.`);
    }
  }

  // ---- Timeline
  const timeline = [
    ...deaths.map((d) => ({ t: d.t, kind: d.avoidable ? 'mistake' : 'death', text: d.avoidable ? 'Avoidable death' : 'Death' })),
    ...bought.map((r) => ({ t: r.t, kind: 'item', text: itemLabel(r.key) })),
    ...myObs.map((w) => ({ t: w.t, kind: 'ward', text: 'Observer ward' })),
    ...mistakes.filter((m) => !m.tag.startsWith('DEATH')).map((m) => ({ t: m.t, kind: 'mistake', text: m.title })),
  ].sort((a, b) => a.t - b.t);

  const series = (field) => dossier.minutes.map((row) => row[slot][F[field]]);

  return {
    v: 2,
    matchId: dossier.matchId,
    duration: dossier.duration,
    player: { slot, name: me.name, hero, team: me.team, won, role, rank },
    benchmark: { source: pro.source, games: pro.n },
    grade: { score, letter: letter(score) },
    areas,
    story,
    biggest,
    rule: biggest ? RULES[biggest.tag] : 'Keep doing what worked: pick one area above below B and focus on it next game.',
    mistakes,
    timeline,
    charts: {
      gold: { you: series('gold'), pro: pro.gold || [] },
      xp: { you: series('xp'), pro: pro.xp || [] },
      lh: { you: series('lh'), pro: pro.lh || [] },
    },
    deaths,
    wards: myWards.filter((w) => w.p === slot),
    items: itemRows,
    missed,
    win,
    movement: movement && { games: heat.games, phases: movement.map((m, i) => ({ ...m, pros: heat.pros?.[i] ?? null })) },
    ...teamplay(dossier, slot),
  };
}
