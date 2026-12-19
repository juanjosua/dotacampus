import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "ogre_magi",
  role: "pos4",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tough support who sometimes casts a spell several times. Fireblast stuns a hero, Ignite burns and slows, Bloodlust gives an ally attack and move speed, and Multicast gives a chance to cast these spells two, three or four times.",
  curve: {
    early: 4,
    mid: 3,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Phase Boots",
      why: "The most common first item in public games.",
    },
    {
      at: "Early game",
      what: "Hand of Midas",
      why: "Common to grow faster and multicast for gold.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to reach heroes and stun them.",
    },
  ],
  teamfight: {
    target: "Their carry or a support who stands close.",
    position: "Close to your carry, ready to Bloodlust.",
    commit: "Bloodlust your carry, Fireblast their key hero, and Ignite the group.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Fireblast catches him.",
    },
    {
      hero: "drow_ranger",
      why: "Stun and Ignite stop her.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break drains your small mana.",
    },
    {
      hero: "silencer",
      why: "Global Silence stops your spells.",
    },
  ],
  synergies: [
    {
      hero: "troll_warlord",
      why: "Bloodlust and Fervor make him very fast.",
    },
    {
      hero: "ursa",
      why: "Bloodlust makes his Fury Swipes stack faster.",
    },
  ],
  scenarios: [
    {
      id: "ogre-lane-fireblast",
      title: "Stun in lane",
      situation: "5:00. The enemy offlaner walks up to hit your carry in the bottom lane.",
      takeaway: "Fireblast is a strong stun early. Stun the enemy who walks up and let your carry hit.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They walk up",
          text: "The enemy offlaner walks up to your carry.",
          tokens: [
            {
              id: "og",
              kind: "ally",
              at: [70, 82],
              hero: "ogre_magi",
            },
            {
              id: "a1",
              kind: "ally",
              at: [68, 80],
              label: "1",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [65, 81],
            },
          ],
        },
        {
          title: "Fireblast",
          text: "Fireblast them. They cannot move.",
          arrows: [
            {
              from: [70, 82],
              to: [65, 81],
            },
          ],
          focus: [65, 81],
        },
        {
          title: "Hit",
          text: "Your carry hits; Ignite them when they run.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [66, 81],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [68, 80],
              to: [66, 81],
              tone: "ally",
            },
          ],
          focus: [65, 81],
        },
      ],
    },
  ],
};

export default hero;
