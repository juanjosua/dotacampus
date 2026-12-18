import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "magnataur",
  role: "pos3",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "An initiator who wins fights with one spell. Shockwave hits a line, Empower gives an ally cleave and damage, Skewer drags enemies with you, and Reverse Polarity pulls everyone near you into one spot and stuns them.",
  curve: { early: 3, mid: 5, late: 4 },
  spikes: [
    { at: "~7 min", what: "Power Treads", why: "You can farm and fight; pros buy Treads on Magnus." },
    { at: "~14 min", what: "Blink Dagger", why: "Blink, Reverse Polarity: you can start any fight." },
    { at: "~24 min", what: "Black King Bar", why: "You survive long enough to Skewer a second hero into your team." },
  ],
  teamfight: {
    target: "As many enemies as possible: Reverse Polarity wants three or more.",
    position: "In the fog to the side of the enemy team, with Blink ready.",
    commit: "Blink, Reverse Polarity, then Skewer the group towards your team.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Reverse Polarity and Empowered cleave wipe illusions." },
    { hero: "sniper", why: "Blink and Reverse Polarity catch him at the back." },
  ],
  weakAgainst: [
    { hero: "lion", why: "Hex stops you before you can Blink." },
  ],
  synergies: [
    { hero: "witch_doctor", why: "His cask bounces between enemies you grouped." },
    { hero: "sven", why: "Empower gives him even more cleave; your stun lets him land God's Strength hits." },
  ],
  scenarios: [
    {
      id: "magnus-rp-skewer",
      title: "Reverse Polarity, then Skewer",
      situation: "25:00. The enemy team walks through the river towards the top Roshan pit. You have Blink.",
      takeaway: "Reverse Polarity groups them; Skewer brings them to your team. Do both before they can react.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Blink in",
          text: "Wait until they walk close together, then Blink into the middle and Reverse Polarity.",
          tokens: [
            { id: "mg", kind: "ally", hero: "magnataur", at: [36, 44] },
            { id: "e1", kind: "enemy", label: "1", at: [31, 39] },
            { id: "e2", kind: "enemy", label: "2", at: [33, 38] },
            { id: "e4", kind: "enemy", label: "4", at: [32, 41] },
          ],
          arrows: [{ from: [36, 44], to: [32, 39.5] }],
        },
        {
          title: "Skewer them home",
          text: "Skewer drags the stunned group towards your team. They land among your heroes.",
          tokens: [
            { id: "mg", kind: "ally", hero: "magnataur", at: [37, 45] },
            { id: "e1", kind: "enemy", label: "1", at: [36, 44] },
            { id: "e2", kind: "enemy", label: "2", at: [37.5, 43.5] },
            { id: "e4", kind: "enemy", label: "4", at: [36.5, 46] },
            { id: "a1", kind: "ally", label: "1", at: [39, 47] },
          ],
          arrows: [{ from: [32, 39.5], to: [37, 45] }],
          focus: [37, 45],
        },
      ],
    },
  ],
};

export default hero;
