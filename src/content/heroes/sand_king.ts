import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "sand_king",
  role: "pos2",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "An initiator who strikes from underground. Burrowstrike stuns a line of enemies, Sand Storm hides you and damages around you, Stinger slows, and Epicenter sends pulses that slow and damage everyone nearby.",
  curve: { early: 4, mid: 5, late: 3 },
  spikes: [
    { at: "Level 1–5", what: "Sand Storm", why: "You clear waves fast and stay hidden while doing it." },
    { at: "~16 min", what: "Aghanim's Scepter", why: "Your spells grow stronger and you can fight in the middle of the enemy team." },
    { at: "~23 min", what: "Blink Dagger", why: "Channel Epicenter, Blink in, Burrowstrike: the whole team is stunned and slowed." },
  ],
  teamfight: {
    target: "The enemy grouped together: Epicenter hits everyone.",
    position: "Hidden near the fight, with Blink ready.",
    commit: "Start Epicenter in the fog, Blink in as it ends, and Burrowstrike through as many enemies as possible.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Sand Storm and Epicenter wipe out his illusions." },
    { hero: "pudge", why: "Burrowstrike stuns him before he can hook you." },
  ],
  weakAgainst: [
    { hero: "lion", why: "Hex interrupts your Epicenter channel." },
  ],
  synergies: [
    { hero: "puck", why: "Dream Coil holds the group inside Epicenter." },
    { hero: "bane", why: "Fiend's Grip keeps one hero in the pulses." },
  ],
  scenarios: [
    {
      id: "sk-epicenter-blink",
      title: "Epicenter, Blink, Burrowstrike",
      situation: "23:00. The enemy team stands together near the bottom Roshan pit. You have Blink Dagger.",
      takeaway: "Channel Epicenter where they cannot see you. The fight starts the moment you land.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Channel in the fog",
          text: "Stand in the trees out of sight and start Epicenter.",
          tokens: [
            { id: "sk", kind: "ally", hero: "sand_king", at: [58, 67] },
            { id: "e1", kind: "enemy", label: "1", at: [64.5, 62.8] },
            { id: "e3", kind: "enemy", label: "3", at: [66, 60.5] },
            { id: "e4", kind: "enemy", label: "4", at: [63, 60] },
          ],
        },
        {
          title: "Blink and stun",
          text: "As the channel ends, Blink in and Burrowstrike through the group. Every pulse slows them.",
          tokens: [{ id: "sk", kind: "ally", hero: "sand_king", at: [65, 62] }],
          arrows: [{ from: [58, 67], to: [62, 64] }],
          focus: [64.5, 61.5],
        },
      ],
    },
  ],
};

export default hero;
