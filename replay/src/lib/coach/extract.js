// Walks a whole replay once and keeps the facts the coach needs (the "Match Dossier").
// Runs the same in the browser and in Node, so player and pro replays are measured alike.
import Replay from '../replay/Replay.js';
import { GAME_PHASE, TEAM_RADIANT } from '../constants.js';

// Placed wards are units named like this (not the item names)
const WARD_KIND = { npc_dota_ward_base: 'obs', npc_dota_ward_base_truesight: 'sen' };
const round = (v) => Math.round(v);

// Per minute, per player: [networth, totalGold, totalXP, lastHits, denies, kills, deaths, assists, level]
export const MINUTE_FIELDS = ['nw', 'gold', 'xp', 'lh', 'dn', 'k', 'd', 'a', 'lvl'];

export default function extract(buffer, { onProgress } = {}) {
  const replay = new Replay(buffer);
  replay.start();
  replay.jumpTo(GAME_PHASE.PRE_GAME);
  replay.seek(replay.tick + replay.ticksPerSecond); // heroes are assigned a moment after pre-game starts

  const players = replay.players.filter((p) => p.isPlayer).sort((a, b) => a.slot - b.slot);
  const slotByHero = new Map();
  const out = {
    v: 1,
    players: players.map((p) => ({
      slot: p.slot,
      name: p.name,
      steamId: p.steamID ? String(p.steamID) : null,
      team: p.teamID === TEAM_RADIANT ? 'radiant' : 'dire',
      hero: p.hero?.refname || null,
    })),
    track: players.map(() => []), // per second from the horn: [x, y] or null while dead
    minutes: [],
    deaths: [],
    wards: [],
    items: [],
  };

  const seenItems = new Set();
  const liveWards = new Map();
  const wasDead = players.map(() => false);
  let lastSecond = null;
  const step = Math.max(1, Math.round(replay.ticksPerSecond / 2));

  while (replay.parser.parsing && replay.game.phase !== GAME_PHASE.POST_GAME) {
    replay.seek(replay.tick + step);
    const t = replay.game.clockTime;
    if (t === null || replay.game.phase !== GAME_PHASE.GAME_IN_PROGRESS) continue;
    const second = Math.floor(t);
    if (second === lastSecond) continue;
    lastSecond = second;

    players.forEach((p, i) => {
      const hero = p.hero;
      if (!hero) return;
      slotByHero.set(hero.handle, i);
      slotByHero.set(p.handle, i); // wards are owned by either the hero or the player controller
      const dead = hero.isDead || hero.isWaitingToSpawn;
      out.track[i][second] = dead ? null : [round(hero.position.x), round(hero.position.y)];
      if (dead && !wasDead[i]) {
        out.deaths.push({ t: second, p: i, x: round(hero.position.x), y: round(hero.position.y) });
      }
      wasDead[i] = dead;
    });

    // Sampling can step over the exact :00 second, so take the first sample of each new minute
    if (second >= 0 && out.minutes.length <= Math.floor(second / 60)) {
      out.minutes[Math.floor(second / 60)] = players.map((p) => [
        p.networth, p.totalEarnedGold, p.totalEarnedXP, p.lastHits, p.denies,
        p.kills, p.deaths, p.assists, p.hero?.level ?? 0,
      ]);
    }

    // An item is "bought" the first second its handle shows up in a hero's slots
    // (items carry no usable owner field in 7.42 replays). Combined items appear when assembled.
    players.forEach((p, i) => {
      const hero = p.hero;
      if (!hero) return;
      const handles = [...hero.inventoryHandles, ...hero.backpackHandles, ...hero.stashHandles, hero.neutralItemHandle];
      for (const handle of handles) {
        if (handle == null || seenItems.has(handle)) continue;
        const item = replay.items.get(handle);
        if (!item) continue;
        seenItems.add(handle);
        out.items.push({ t: second, p: i, item: item.refname.replace('item_', '') });
      }
    });

    const present = new Set();
    for (const unit of replay.units) {
      const kind = WARD_KIND[unit.refname];
      if (!kind) continue;
      present.add(unit.handle);
      if (!liveWards.has(unit.handle)) {
        const ward = {
          t: second, end: null, kind,
          team: unit.teamID === TEAM_RADIANT ? 'radiant' : 'dire',
          p: slotByHero.get(unit.ownerHandle) ?? null,
          x: round(unit.position.x), y: round(unit.position.y),
        };
        liveWards.set(unit.handle, ward);
        out.wards.push(ward);
      }
    }
    for (const [handle, ward] of liveWards) {
      if (!present.has(handle)) { ward.end = second; liveWards.delete(handle); }
    }

    if (onProgress && second % 30 === 0) onProgress(replay.tick / replay.lastTick);
  }

  const info = replay.parser.summary?.gameInfo?.dota;
  out.matchId = info?.matchId ? String(info.matchId) : null;
  out.winner = info?.gameWinner === TEAM_RADIANT ? 'radiant' : info?.gameWinner ? 'dire' : null;
  out.duration = lastSecond;
  out.endedAt = info?.endTime ? info.endTime * 1000 : null;
  return out;
}
