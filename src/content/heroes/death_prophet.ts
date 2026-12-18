import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "death_prophet",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A ghost who pushes towers fast. Crypt Swarm damages in a line, Silence silences an area, Spirit Siphon drains health, and Exorcism releases spirits that attack.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Crypt Swarm",
      why: "Clear waves fast.",
    },
    {
      at: "~7 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed for Exorcism and pushes.",
    },
    {
      at: "~18 min",
      what: "Blink Dagger",
      why: "Blink in and Exorcism.",
    },
  ],
  teamfight: {
    target: "Groups: Silence hits them all.",
    position: "At the front, with Exorcism up.",
    commit: "Silence the group, Exorcism, and Spirit Siphon to stay alive.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Crypt Swarm and Exorcism hit his illusions.",
    },
    {
      hero: "sniper",
      why: "Exorcism spirits reach him at the back.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break empties the mana you need.",
    },
    {
      hero: "viper",
      why: "His slows keep you from reaching fights.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Silence the group after Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them in your Exorcism.",
    },
  ],
  scenarios: [
    {
      id: "dp-exorcism-push",
      title: "Exorcism to push",
      situation: "18:00. Your team pushes the enemy mid tower.",
      takeaway: "Exorcism spirits hit buildings too. Push a tower when the enemy cannot defend it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Push",
          text: "Walk with your team and creeps to the enemy mid tower.",
          tokens: [
            {
              id: "dp",
              kind: "ally",
              at: [50, 49],
              hero: "death_prophet",
            },
          ],
        },
        {
          title: "Exorcism",
          text: "Cast Exorcism next to the tower. The spirits and your team take it down fast.",
          arrows: [
            {
              from: [50, 49],
              to: [52.5, 44.9],
            },
          ],
          focus: "direMidT1",
        },
      ],
    },
  ],
};

export default hero;
