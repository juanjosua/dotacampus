import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "gyrocopter",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A ranged carry who hits many targets. Rocket Barrage damages nearby enemies, Homing Missile stuns, Flak Cannon makes your attacks hit everyone nearby, and Call Down drops missiles that slow.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Falcon Blade + Power Treads",
      why: "Pros buy both early: damage, mana and attack speed for Flak Cannon.",
    },
    {
      at: "Level 6",
      what: "Call Down",
      why: "Missiles that slow a whole area: you join fights from far away.",
    },
    {
      at: "~24 min",
      what: "Black King Bar",
      why: "You can stand in the fight and keep hitting with Flak.",
    },
  ],
  teamfight: {
    target: "Groups: Flak Cannon hits all of them.",
    position: "Behind your team, at attack range.",
    commit: "Call Down on the group, Flak Cannon, and keep attacking whoever is closest.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Flak Cannon hits all his illusions at once.",
    },
    {
      hero: "bane",
      why: "Rocket Barrage wins your lane against him.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "She jumps on you and kills you before Flak helps.",
    },
    {
      hero: "axe",
      why: "Berserker's Call catches you up close.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Grouped enemies take every Flak hit.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while you shoot.",
    },
  ],
  scenarios: [
    {
      id: "gyro-flak-wave",
      title: "Flak the wave",
      situation: "10:00. A big wave pushes your bottom tower.",
      takeaway: "Flak Cannon makes each attack hit every enemy nearby. Clear the wave fast, then go back to farming.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The wave",
          text: "A big wave reaches your tower. Do not let it hit the tower.",
          tokens: [
            {
              id: "gy",
              kind: "ally",
              at: [70, 81],
              hero: "gyrocopter",
            },
            {
              id: "w",
              kind: "enemyCreeps",
              at: [75, 81],
            },
          ],
        },
        {
          title: "Flak",
          text: "Flak Cannon and attack the wave. Every hit lands on all creeps; the wave is gone in seconds.",
          arrows: [
            {
              from: [70, 81],
              to: [75, 81],
            },
          ],
          focus: [75, 81],
        },
      ],
    },
  ],
};

export default hero;
