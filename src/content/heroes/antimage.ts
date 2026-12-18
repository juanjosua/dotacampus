import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "antimage",
  role: "pos1",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "The fastest farmer in the game. Mana Break burns enemy mana with every hit, Blink moves you across the map, Counterspell protects you from spells, and Mana Void punishes heroes who ran out of mana.",
  curve: { early: 2, mid: 3, late: 5 },
  spikes: [
    { at: "~14 min", what: "Battle Fury", why: "You clear a whole wave or camp in seconds. From now on you farm two places at once." },
    { at: "~21 min", what: "Manta Style", why: "Illusions burn mana and push lanes. You can start joining fights you are sure to win." },
    { at: "~29 min", what: "Eye of Skadi", why: "You are tanky enough to fight in the middle of a teamfight, not just pick off stragglers." },
  ],
  teamfight: {
    target: "Supports and intelligence heroes with low mana pools; Mana Void the one with the least mana left.",
    position: "Outside the fight until disables are used, then Blink onto the back line.",
    commit: "Join only after the enemy's main stuns are on cooldown. Blink out the moment you are focused.",
  },
  strongAgainst: [
    { hero: "sniper", why: "Blink closes the distance and Mana Break leaves him unable to escape." },
    { hero: "morphling", why: "Mana Break drains the mana he needs for Waveform and morphing." },
  ],
  weakAgainst: [
    { hero: "axe", why: "Berserker's Call catches you before you can Blink away." },
    { hero: "earthshaker", why: "Fissure and Echo Slam lock you down in the middle of your farm." },
  ],
  synergies: [
    { hero: "crystal_maiden", why: "Her slows and Arcane Aura keep you farming safely in a lane she controls." },
    { hero: "earthshaker", why: "Fissure and Echo Slam hold enemies while you burn their mana." },
  ],
  scenarios: [
    {
      id: "am-farm-route",
      title: "Battle Fury is done: farm two places at once",
      situation: "15:00. You just finished Battle Fury. Your lane has a wave coming and your jungle is full.",
      takeaway: "Never walk anywhere without farming on the way. Lane, camp, camp, lane: always move towards the next gold.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Take the wave first",
          text: "The wave is the most gold in the smallest time. Clear it under your tower with Battle Fury's cleave.",
          tokens: [{ id: "am", kind: "ally", hero: "antimage", at: "radBotT1" }, { id: "w", kind: "enemyCreeps", at: [70.5, 81] }],
          focus: [70.5, 81],
        },
        {
          title: "Blink into the jungle",
          text: "Blink to the closest camp, clear it, then the next. Blink also saves time on the way back.",
          tokens: [{ id: "am", kind: "ally", hero: "antimage", at: "radJungle" }],
          remove: ["w"],
          arrows: [{ from: "radBotT1", to: "radJungle" }],
        },
        {
          title: "Back for the next wave",
          text: "A new wave meets yours every 30 seconds. Be back at the lane when it arrives, then repeat.",
          tokens: [{ id: "am", kind: "ally", hero: "antimage", at: [75, 81] }, { id: "w2", kind: "enemyCreeps", at: [77, 81] }],
          arrows: [{ from: "radJungle", to: [75, 81], dashed: true }],
        },
      ],
    },
  ],
};

export default hero;
