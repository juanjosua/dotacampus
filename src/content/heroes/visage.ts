import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "visage",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who fights with stone birds. Grave Chill steals speed from a hero, Soul Assumption gathers damage around you and fires a blast, Gravekeeper's Cloak cuts the damage you take, and Summon Familiars calls birds that fight, push and can turn to stone to stun.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads",
      why: "The most common first boots in public games.",
    },
    {
      at: "Mid game",
      what: "Vladmir's Offering and Orchid Malevolence",
      why: "Common items for familiars and silence.",
    },
    {
      at: "Mid game",
      what: "Aghanim's Scepter",
      why: "Common to turn into a bird and fly.",
    },
  ],
  teamfight: {
    target: "A hero you can stun with familiars and burst.",
    position: "Behind your familiars.",
    commit: "Send familiars in, Stone Form to stun, Grave Chill the key hero, and Soul Assumption.",
  },
  strongAgainst: [
    {
      hero: "storm_spirit",
      why: "Familiars stun him and Orchid silences.",
    },
    {
      hero: "sniper",
      why: "Familiars reach him fast.",
    },
  ],
  weakAgainst: [
    {
      hero: "medusa",
      why: "Split Shot kills familiars.",
    },
    {
      hero: "earthshaker",
      why: "Echo Slam hurts every familiar.",
    },
  ],
  synergies: [
    {
      hero: "chen",
      why: "Many units push early.",
    },
    {
      hero: "lion",
      why: "Two stuns in a row.",
    },
  ],
  scenarios: [
    {
      id: "visage-familiar-gank",
      title: "Familiar gank",
      situation: "11:00. The enemy offlaner stands alone at your top lane.",
      takeaway: "Familiars can stun with Stone Form. Fly them in, stun, and hit while the hero cannot move.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Lone offlaner",
          text: "The enemy offlaner stands alone at your top lane.",
          tokens: [
            {
              id: "vi",
              kind: "ally",
              at: [42, 54],
              hero: "visage",
            },
            {
              id: "f",
              kind: "allyCreeps",
              at: [40, 50],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [17, 32],
            },
          ],
        },
        {
          title: "Familiars fly",
          text: "Send your familiars to the offlaner.",
          tokens: [
            {
              id: "f",
              kind: "allyCreeps",
              at: [18, 34],
            },
          ],
          arrows: [
            {
              from: [40, 50],
              to: [18, 34],
              tone: "ally",
            },
          ],
          focus: [17, 32],
        },
        {
          title: "Stone Form",
          text: "Stone Form stuns them. Grave Chill and hit.",
          tokens: [
            {
              id: "vi",
              kind: "ally",
              at: [20, 36],
              hero: "visage",
            },
          ],
          arrows: [
            {
              from: [42, 54],
              to: [20, 36],
            },
          ],
          focus: [17, 32],
        },
      ],
    },
  ],
};

export default hero;
