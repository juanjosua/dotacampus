import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "sven",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A carry who hits like a truck. Storm Hammer stuns an area, Great Cleave splashes your attacks, Warcry gives armor and speed to your team, and God's Strength doubles your damage.",
  curve: { early: 3, mid: 5, late: 4 },
  spikes: [
    { at: "~10 min", what: "Mask of Madness", why: "Pros rush it: cleave plus attack speed clears camps and waves in seconds." },
    { at: "~17 min", what: "Blink Dagger", why: "Blink, Storm Hammer, God's Strength: you kill a support before they can move." },
    { at: "~23 min", what: "Black King Bar", why: "You can stay in the fight while your cleave hits everyone." },
  ],
  teamfight: {
    target: "A group of enemies: cleave hits everyone behind your target.",
    position: "Ready to Blink in once the enemy's big stuns are used.",
    commit: "Blink, Storm Hammer, God's Strength, then BKB if they turn on you.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Great Cleave kills all his illusions at once." },
    { hero: "crystal_maiden", why: "Blink and Hammer kill her before Freezing Field starts." },
  ],
  weakAgainst: [
    { hero: "drow_ranger", why: "Gust silences you and she kites you." },
  ],
  synergies: [
    { hero: "magnataur", why: "Empower and Reverse Polarity: the enemy is grouped for your cleave." },
    { hero: "dazzle", why: "Shallow Grave keeps you alive through their burst." },
  ],
  scenarios: [
    {
      id: "sven-mom-farm",
      title: "Mask of Madness: farm, don't fight",
      situation: "11:00. You just bought Mask of Madness. Two camps are up and a wave is coming.",
      takeaway: "Mask of Madness makes you farm twice as fast but takes armor. Use it on creeps, not in an even fight.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Clear the wave",
          text: "Cleave the whole wave in a few hits under your tower.",
          tokens: [
            { id: "sv", kind: "ally", hero: "sven", at: [73.4, 81] },
            { id: "w", kind: "enemyCreeps", at: [75.5, 81] },
          ],
        },
        {
          title: "Then the camps",
          text: "Walk to the closest camps and clear both. Come back for the next wave.",
          tokens: [{ id: "sv", kind: "ally", hero: "sven", at: [66, 74] }],
          arrows: [{ from: [73.4, 81], to: [66, 74] }],
          focus: [66, 74],
        },
      ],
    },
  ],
};

export default hero;
