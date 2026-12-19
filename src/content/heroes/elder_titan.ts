import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "elder_titan",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who sends his Astral Spirit ahead of him. Echo Stomp knocks nearby enemies out, Astral Spirit flies through enemies and comes back to make you stronger, Natural Order takes away armor and magic resistance, and Earth Splitter cracks the ground and hits for a share of each enemy's health.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Astral Spirit",
      why: "Send it through the wave and the enemy heroes for harass.",
    },
    {
      at: "Mid game",
      what: "Tranquil or Phase Boots",
      why: "Players buy them early to walk the map.",
    },
    {
      at: "Mid game",
      what: "Aghanim's Scepter",
      why: "A common pick that makes your fights stronger.",
    },
  ],
  teamfight: {
    target: "A group: Earth Splitter hits everyone in its line.",
    position: "At the side, with the Astral Spirit sent in first.",
    commit: "Send the Spirit in, Echo Stomp both spots, then Earth Splitter through the group.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Echo Stomp and Earth Splitter hit all his images.",
    },
    {
      hero: "medusa",
      why: "Natural Order and Splitter cut through her mana and health.",
    },
  ],
  weakAgainst: [
    {
      hero: "silencer",
      why: "Silence stops your channel.",
    },
    {
      hero: "riki",
      why: "He hits you before you can stomp.",
    },
  ],
  synergies: [
    {
      hero: "sven",
      why: "Natural Order makes his cleave hit much harder.",
    },
    {
      hero: "legion_commander",
      why: "Lower armor means a shorter Duel.",
    },
  ],
  scenarios: [
    {
      id: "et-splitter-line",
      title: "Splitter the line",
      situation: "24:00. Your top T1 has fallen. Four enemies walk down the top lane in a line toward your T2.",
      takeaway: "Earth Splitter takes 3 seconds to break. Cast it along the line they walk, so they are still in it when it breaks.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They walk in a line",
          text: "The enemy walks down the top lane toward your tower.",
          tokens: [
            {
              id: "et",
              kind: "ally",
              at: "radTopT2",
              hero: "elder_titan",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [16, 42],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [16, 39],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [16, 36],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [16, 33],
            },
          ],
        },
        {
          title: "Cast along the lane",
          text: "Earth Splitter straight up the lane, from your tower toward them.",
          arrows: [
            {
              from: "radTopT2",
              to: [16, 33],
            },
          ],
          focus: [16, 38],
        },
        {
          title: "It breaks",
          text: "The crack breaks under the group. They are slowed and your team runs in.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [17, 49],
              label: "1",
            },
            {
              id: "a2",
              kind: "ally",
              at: [15, 48],
              label: "2",
            },
          ],
          focus: [16, 38],
        },
      ],
    },
  ],
};

export default hero;
