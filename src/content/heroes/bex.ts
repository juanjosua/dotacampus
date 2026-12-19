import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "bex",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "Bex and Bogg, a ranged support who drives enemies mad. Every attack and spell adds Madness to enemy heroes, and at 100 Madness they lose control for a few seconds and attack their own team. Cosmic Horrors roots a small area and sends a critter after each hero hit, Eldritch Grasp grabs enemies around an ally or a building and pulls them in, Shriek of Shuggoth is a long channelled cone of damage, and The Howling Mass turns you into a rolling ball with a barrier that can swallow enemies and spit them out.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 2",
      what: "Cosmic Horrors and Eldritch Grasp",
      why: "A root plus a pull under your own tower makes early dives and lane kills easy.",
    },
    {
      at: "Level 6",
      what: "The Howling Mass",
      why: "You roll through trees and cliffs with a barrier, so you can start a fight from an angle they do not watch.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger or Aghanim's Scepter",
      why: "Blink lets you land Shriek and the root at once; Scepter adds a big tendril that keeps hitting the most maddened enemy.",
    },
  ],
  teamfight: {
    target: "The heroes standing close together: Madness makes them hit each other.",
    position: "To the side of the fight, where a long Shriek cone covers the most enemies.",
    commit: "Root the group with Cosmic Horrors, Shriek while they cannot move, and roll in with The Howling Mass to swallow anyone who tries to escape.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Madness turns her big hits against her own team.",
    },
    {
      hero: "troll_warlord",
      why: "A maddened Troll with Battle Trance hurts his allies badly.",
    },
    {
      hero: "slark",
      why: "The root and the pull keep him from slipping away.",
    },
  ],
  weakAgainst: [
    {
      hero: "life_stealer",
      why: "Rage makes him immune to your root and pull.",
    },
    {
      hero: "legion_commander",
      why: "Duel cancels your Shriek and holds you in place.",
    },
    {
      hero: "oracle",
      why: "False Promise and dispels clear Madness and save the target.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for a full Shriek.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while Madness builds.",
    },
    {
      hero: "dark_seer",
      why: "Vacuum and Wall bunch enemies so they hit each other when mad.",
    },
  ],
  scenarios: [
    {
      id: "bex-grasp-tower",
      title: "Pull them under the tower",
      situation: "6:00. Two enemies dive your carry under your bottom T1. You stand behind the tower.",
      takeaway: "Eldritch Grasp works on buildings. Cast it on your own tower when they dive: it grabs them, slows them and pulls them back under the tower.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They dive",
          text: "Two enemies chase your carry under your bottom T1.",
          tokens: [
            {
              id: "bx",
              kind: "ally",
              at: [69, 83],
              hero: "bex",
            },
            {
              id: "a1",
              kind: "ally",
              at: [72, 81.5],
              label: "1",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [77, 79],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [78, 81],
            },
          ],
        },
        {
          title: "Eldritch Grasp the tower",
          text: "Cast Eldritch Grasp on the tower. The tendrils grab both divers and slow them.",
          arrows: [
            {
              from: [69, 83],
              to: "radBotT1",
              tone: "ally",
            },
          ],
          focus: "radBotT1",
        },
        {
          title: "Pulled in",
          text: "After a few seconds they are pulled to the tower. Root them with Cosmic Horrors and kill them.",
          tokens: [
            {
              id: "e3",
              kind: "enemy",
              label: "x",
              at: [74.5, 80.5],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [74, 82],
            },
          ],
          arrows: [
            {
              from: [69, 83],
              to: [74.2, 81.2],
              tone: "ally",
            },
          ],
          focus: [74, 81],
        },
      ],
    },
    {
      id: "bex-mass-angle",
      title: "Roll in from the trees",
      situation: "22:00. The enemy team hits your mid T2. You are in your jungle, out of their sight.",
      takeaway: "The Howling Mass rolls through trees and cliffs. Start the fight from the side they do not watch, swallow one hero and spit them towards your team.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They push",
          text: "Three enemies hit your mid T2. Your team waits behind the tower.",
          tokens: [
            {
              id: "bx",
              kind: "ally",
              at: [42, 70],
              hero: "bex",
            },
            {
              id: "a1",
              kind: "ally",
              at: [32, 62],
              label: "1",
            },
            {
              id: "a2",
              kind: "ally",
              at: [33, 64],
              label: "2",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [38, 59],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [37, 60],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [39, 61],
            },
          ],
        },
        {
          title: "Roll in",
          text: "Cast The Howling Mass and roll through the trees into their side.",
          tokens: [
            {
              id: "bx",
              kind: "ally",
              at: [38.5, 61.5],
              hero: "bex",
            },
          ],
          arrows: [
            {
              from: [42, 70],
              to: [38.5, 61.5],
              tone: "ally",
            },
          ],
          focus: [38.5, 61.5],
        },
        {
          title: "Swallow and Shriek",
          text: "Engorge the hero in the middle and spit them towards your team, then Shriek the rest.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [34, 62],
            },
          ],
          arrows: [
            {
              from: [38.5, 61.5],
              to: [34, 62],
              tone: "ally",
            },
          ],
          focus: [36, 61],
        },
      ],
    },
  ],
};

export default hero;
