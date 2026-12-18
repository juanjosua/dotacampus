import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "bloodseeker",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A carry who hunts wounded heroes. Blood Rite silences and damages an area, Bloodrage makes you hit harder, Thirst makes you faster when enemies are low, and Rupture punishes every step the target takes.",
  curve: { early: 3, mid: 5, late: 3 },
  spikes: [
    { at: "Level 6", what: "Rupture", why: "Any hero that has to run from you takes huge damage; low enemies stay home." },
    { at: "~13 min", what: "Maelstrom", why: "You farm waves and camps quickly and your attacks bounce through fights." },
    { at: "~25 min", what: "Black King Bar", why: "You can stay in a fight long enough for your attacks to matter." },
  ],
  teamfight: {
    target: "Rupture a hero who must move: a carry chasing your team, or a support trying to escape.",
    position: "On the edge of the fight, ready to chase anyone who runs.",
    commit: "Blood Rite where enemies will be standing, then attack whoever is lowest.",
  },
  strongAgainst: [
    { hero: "antimage", why: "Rupture punishes every Blink he uses." },
    { hero: "phantom_lancer", why: "Rupture on the real Lancer makes Doppelganger and running painful." },
  ],
  weakAgainst: [
    { hero: "lion", why: "Hex stops your attacks before you get going." },
  ],
  synergies: [
    { hero: "mirana", why: "Sacred Arrow lands, you arrive with Thirst and Rupture." },
    { hero: "crystal_maiden", why: "Her slows keep targets in range for your attacks." },
  ],
  scenarios: [
    {
      id: "bs-rupture-runner",
      title: "Rupture the hero who has to run",
      situation: "16:00. An enemy support is caught in your jungle at half health. Their tower is far away.",
      takeaway: "Rupture is strongest on a hero who must move. Cast it as they turn to run, then follow with Thirst.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "They are far from home",
          text: "The support is alone and far from their tower. Every step back costs them health.",
          tokens: [{ id: "bs", kind: "ally", hero: "bloodseeker", at: [58, 70] }, { id: "e5", kind: "enemy", label: "5", at: "radJungle" }],
        },
        {
          title: "Rupture, then chase",
          text: "Rupture as they start running. Thirst speeds you up as their health drops; finish them before the river.",
          tokens: [{ id: "bs", kind: "ally", hero: "bloodseeker", at: [55, 64] }, { id: "e5", kind: "enemy", label: "5", at: [56, 60] }],
          arrows: [{ from: "radJungle", to: [56, 60], tone: "enemy" }],
          focus: [56, 60],
        },
      ],
    },
  ],
};

export default hero;
