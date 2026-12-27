// Walks a whole replay once and keeps the facts the coach needs (the "Match Dossier").
// Runs the same in the browser and in Node, so player and pro replays are measured alike.
import Replay from '../replay/Replay.js';
import { GAME_PHASE, TEAM_RADIANT } from '../constants.js';

// Placed wards are units named like this (not the item names)
const WARD_KIND = { npc_dota_ward_base: 'obs', npc_dota_ward_base_truesight: 'sen' };
const round = (v) => Math.round(v);
const BUILDING_KIND = (name) => (name.includes('tower') && !name.includes('watch') ? 'tower'
  : name.includes('rax') ? 'rax' : name.endsWith('_fort') ? 'fort' : null);
// Bit n of this array on a team's data entity is set while that team sees the unit with entity index n
const seesUnit = (data, index) => Number(
  (BigInt(data.get(`m_bNPCVisibleState.${String(index >> 6).padStart(4, '0')}`) || 0) >> BigInt(index & 63)) & 1n,
) === 1;
const pct = (u) => (u.hpMax > 0 ? Math.round((100 * u.hp) / u.hpMax) : 0);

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
    v: 4,
    players: players.map((p) => ({
      slot: p.slot,
      name: p.name,
      steamId: p.steamID ? String(p.steamID) : null,
      team: p.teamID === TEAM_RADIANT ? 'radiant' : 'dire',
      hero: p.hero?.refname || null,
    })),
    track: players.map(() => []), // per second from the horn: [x, y, hp %] or null while dead
    seen: players.map(() => []), // seconds the hero came into and went out of the enemy team's sight, in turn
    minutes: [],
    final: [],
    deaths: [],
    wards: [],
    items: [],
    buildings: [], // towers, barracks, ancients: {kind, team, name, x, y, died}
    roshan: [], // seconds Roshan died
  };
  const buildingByHandle = new Map();
  let roshanAlive = false;

  // the data entity of each hero's enemy team
  const teamData = (name) => [...replay.parser.entities].find((e) => e.class.name === name);
  const radiantData = teamData('CDOTA_DataRadiant');
  const direData = teamData('CDOTA_DataDire');
  const enemyData = players.map((p) => (p.teamID === TEAM_RADIANT ? direData : radiantData));
  if (!radiantData || !direData) delete out.seen; // unknown, which is not the same as never seen

  const seenItems = new Set();
  const liveWards = new Map();
  const counted = players.map((p) => p.deaths);
  const minuteRow = (p) => [
    p.networth, p.totalEarnedGold, p.totalEarnedXP, p.lastHits, p.denies,
    p.kills, p.deaths, p.assists, p.hero?.level ?? 0,
  ];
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
      out.players[i].hero ??= hero.refname; // some games assign heroes a few seconds later
      slotByHero.set(hero.handle, i);
      slotByHero.set(p.handle, i); // wards are owned by either the hero or the player controller
      const dead = hero.isDead || hero.isWaitingToSpawn;
      out.track[i][second] = dead ? null : [round(hero.position.x), round(hero.position.y), pct(hero)];
      if (out.seen) {
        const visible = !dead && seesUnit(enemyData[i], hero.entity.index);
        if (visible !== (out.seen[i].length % 2 === 1)) out.seen[i].push(second);
      }
      // The scoreboard decides what a death is: Aegis and Reincarnation are none, a death bought back within the second is one
      if (p.deaths > counted[i]) {
        const [x, y] = (!dead && out.track[i][second - 1]) || [round(hero.position.x), round(hero.position.y)];
        // items still in the bag and how long until each was ready (seconds): was a save item left unused?
        const inv = hero.inventoryHandles.map((h) => replay.items.get(h)).filter(Boolean)
          .map((it) => [it.refname.replace('item_', ''), Math.max(0, Math.round(it.cooldown.remaining || 0))]);
        out.deaths.push({ t: second, p: i, x, y, inv });
      }
      counted[i] = p.deaths;
    });

    // Sampling can step over the exact :00 second, so take the first sample of each new minute
    if (second >= 0 && out.minutes.length <= Math.floor(second / 60)) {
      out.minutes[Math.floor(second / 60)] = players.map(minuteRow);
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
    let roshanNow = false;
    for (const unit of replay.units) {
      if (unit.type === 'building') {
        const bk = BUILDING_KIND(unit.refname);
        if (bk && !buildingByHandle.has(unit.handle)) {
          const b = {
            kind: bk, team: unit.teamID === TEAM_RADIANT ? 'radiant' : 'dire', name: unit.refname,
            x: round(unit.position.x), y: round(unit.position.y), died: null,
          };
          buildingByHandle.set(unit.handle, b);
          out.buildings.push(b);
        }
        const b = buildingByHandle.get(unit.handle);
        if (b && b.died === null && unit.hp <= 0) b.died = second;
        if (b) present.add(unit.handle);
        continue;
      }
      if (unit.refname === 'npc_dota_roshan' && unit.hp > 0) roshanNow = true;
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
    if (roshanAlive && !roshanNow) out.roshan.push(second);
    roshanAlive = roshanNow;
    for (const [handle, b] of buildingByHandle) {
      if (b.died === null && !present.has(handle)) b.died = second; // destroyed buildings leave the entity list
    }
    for (const [handle, ward] of liveWards) {
      if (!present.has(handle)) { ward.end = second; liveWards.delete(handle); }
    }

    if (onProgress && second % 30 === 0) onProgress(replay.tick / replay.lastTick);
  }

  out.final = players.map(minuteRow); // the scoreboard at the end; `minutes` stops at the last full minute
  const info = replay.parser.summary?.gameInfo?.dota;
  out.matchId = info?.matchId ? String(info.matchId) : null;
  out.winner = info?.gameWinner === TEAM_RADIANT ? 'radiant' : info?.gameWinner ? 'dire' : null;
  out.duration = lastSecond;
  out.endedAt = info?.endTime ? info.endTime * 1000 : null;
  return out;
}
