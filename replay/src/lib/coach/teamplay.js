// Fights, ganks, teamplay numbers and death clips for one player, from the dossier's per-second tracks.
// There is no combat log in the dossier, so fights are found from deaths that happen close in time and space.
const FIGHT_GAP = 15; // seconds between deaths of one fight
const FIGHT_RADIUS = 3000;
const PRESENT_RADIUS = 2000;
const NEAR = 1500;
const CLIP_BEFORE = 20;
const CLIP_AFTER = 2;
const MAP_CENTER = 16384;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const npcId = (hero) => (hero || '').replace('npc_dota_hero_', '');

export default function teamplay(dossier, slot) {
  const me = dossier.players[slot];
  const teamOf = (i) => dossier.players[i].team;
  const mates = dossier.players.map((_, i) => i).filter((i) => i !== slot && teamOf(i) === me.team);
  const enemies = dossier.players.map((_, i) => i).filter((i) => teamOf(i) !== me.team);
  const pos = (i, t) => dossier.track[i]?.[t] || null;
  const near = (who, t, at, r = NEAR) => who.filter((i) => { const p = pos(i, t); return p && dist(p, at) <= r; });

  // ---- Fights: cluster every death of the game
  const clusters = [];
  for (const d of [...dossier.deaths].sort((a, b) => a.t - b.t)) {
    const c = clusters[clusters.length - 1];
    if (c && d.t - c.end <= FIGHT_GAP && dist([d.x, d.y], c.center) <= FIGHT_RADIUS) {
      c.deaths.push(d);
      c.end = d.t;
      c.center = [
        c.deaths.reduce((s, x) => s + x.x, 0) / c.deaths.length,
        c.deaths.reduce((s, x) => s + x.y, 0) / c.deaths.length,
      ];
    } else {
      clusters.push({ start: d.t, end: d.t, center: [d.x, d.y], deaths: [d] });
    }
  }
  const fights = clusters.filter((c) => c.deaths.length >= 2).map((c) => {
    const ours = c.deaths.filter((d) => teamOf(d.p) === me.team).length;
    const theirs = c.deaths.length - ours;
    let present = false;
    for (let t = c.start - 10; t <= c.end && !present; t++) {
      const p = pos(slot, t);
      if (p && dist(p, c.center) <= PRESENT_RADIUS) present = true;
    }
    const died = c.deaths.some((d) => d.p === slot);
    return {
      t: c.start, end: c.end, x: Math.round(c.center[0]), y: Math.round(c.center[1]),
      ours, theirs, present: present || died, died,
      result: theirs > ours ? 'won' : theirs < ours ? 'lost' : 'even',
    };
  });

  // ---- Ganks: your deaths with several enemies around, and enemy deaths you were part of
  const ganked = dossier.deaths.filter((d) => d.p === slot).map((d) => {
    const t = Math.max(0, d.t - 2);
    const at = [d.x, d.y];
    return { t: d.t, enemies: near(enemies, t, at).map((i) => npcId(dossier.players[i].hero)), allies: near(mates, t, at).length };
  }).filter((g) => g.enemies.length >= 2);
  const kills = dossier.deaths.filter((d) => teamOf(d.p) !== me.team).map((d) => {
    const t = Math.max(0, d.t - 2);
    const at = [d.x, d.y];
    const mine = pos(slot, t);
    if (!mine || dist(mine, at) > NEAR) return null;
    return { t: d.t, victim: npcId(dossier.players[d.p].hero), allies: near(mates, t, at).length, alone: near(enemies.filter((i) => i !== d.p), t, at).length === 0 };
  }).filter(Boolean);

  // ---- Teamplay: time spent near teammates and alone on the enemy half
  let alive = 0; let withAlly = 0; let aloneForward = 0; let alliesSum = 0;
  for (let t = 0; t < dossier.track[slot].length; t++) {
    const p = pos(slot, t);
    if (!p) continue;
    alive += 1;
    const n = near(mates, t, p, PRESENT_RADIUS).length;
    alliesSum += n;
    if (n) withAlly += 1;
    const side = (p[0] - MAP_CENTER) + (p[1] - MAP_CENTER);
    if (!n && (me.team === 'radiant' ? side > 0 : side < 0)) aloneForward += 1;
  }
  const pct = (v) => (alive ? Math.round((v / alive) * 100) : 0);
  const summary = {
    fights: fights.length,
    fightsJoined: fights.filter((f) => f.present).length,
    fightsWon: fights.filter((f) => f.present && f.result === 'won').length,
    withAllyPct: pct(withAlly),
    aloneForwardPct: pct(aloneForward),
    avgAllies: alive ? +(alliesSum / alive).toFixed(1) : 0,
  };

  // ---- Death clips: every hero's position around each of your deaths, plus wards near the spot
  const clips = dossier.deaths.filter((d) => d.p === slot).map((d) => {
    const from = Math.max(0, d.t - CLIP_BEFORE);
    const frames = [];
    for (let t = from; t <= d.t + CLIP_AFTER; t++) frames.push(dossier.players.map((_, i) => pos(i, t)));
    const wards = dossier.wards
      .filter((w) => w.t <= d.t && (w.end === null || w.end >= from) && dist([w.x, w.y], [d.x, d.y]) <= 3500)
      .map((w) => ({ x: w.x, y: w.y, kind: w.kind, team: w.team }));
    return { t: d.t, from, x: d.x, y: d.y, frames, wards };
  });

  return {
    fights,
    ganks: { ganked, kills },
    teamplay: summary,
    clips,
    heroes: dossier.players.map((p) => ({ hero: npcId(p.hero), team: p.team })),
  };
}
