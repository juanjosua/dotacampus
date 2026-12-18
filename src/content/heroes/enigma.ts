import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "enigma",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An initiator who pulls a whole team into a Black Hole. Malefice stuns again and again, Demonic Summoning makes small creatures that farm for you, Midnight Pulse damages everyone in an area, and Black Hole pulls and holds everyone near it.",
  curve: {
    early: 3,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Drum of Endurance",
      why: "Pros buy it early: speed and stats for your team.",
    },
    {
      at: "~14 min",
      what: "Blink Dagger",
      why: "Blink, Black Hole: you can start any fight.",
    },
    {
      at: "~25 min",
      what: "Black King Bar",
      why: "Your Black Hole cannot be interrupted.",
    },
  ],
  teamfight: {
    target: "As many enemies as possible: Black Hole wants three or more.",
    position: "In the fog to the side, with Blink ready.",
    commit: "Midnight Pulse where they stand, Blink in, Black Hole.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Black Hole and Pulse hit all his illusions.",
    },
    {
      hero: "sniper",
      why: "Blink and Black Hole catch him at the back.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex interrupts Black Hole.",
    },
    {
      hero: "puck",
      why: "His silence breaks your Black Hole.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Death Ward shoots everyone in Black Hole.",
    },
    {
      hero: "queenofpain",
      why: "Sonic Wave hits a group held in Black Hole.",
    },
  ],
  scenarios: [
    {
      id: "enigma-blink-bh",
      title: "Blink and Black Hole",
      situation: "26:00. The enemy team stands together near the top Roshan pit.",
      takeaway: "Black Hole wins the game if it catches three or more. Be patient until they group.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Wait for them",
          text: "They walk close together. Stay hidden.",
          tokens: [
            {
              id: "en",
              kind: "ally",
              at: [38, 44],
              hero: "enigma",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [32, 37],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [33, 39],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [31, 39],
            },
          ],
        },
        {
          title: "Blink and hold",
          text: "Blink into the middle and Black Hole. Your team hits them all.",
          tokens: [
            {
              id: "en",
              kind: "ally",
              at: [32, 38],
              hero: "enigma",
            },
          ],
          arrows: [
            {
              from: [38, 44],
              to: [32, 38],
            },
          ],
          focus: [32, 38],
        },
      ],
    },
  ],
};

export default hero;
