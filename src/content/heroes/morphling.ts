import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "morphling",
  role: "pos1",
  difficulty: "Hard",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A carry made of water who shifts between damage and survival. Waveform moves you across the field, Adaptive Strike damages or stuns, and Attribute Shift moves points between Agility for damage and Strength for health.",
  curve: { early: 3, mid: 4, late: 5 },
  spikes: [
    { at: "~6 min", what: "Power Treads", why: "With Waveform you can farm and escape: the lane becomes safe." },
    { at: "~11 min", what: "Vladmir's Offering", why: "Lifesteal keeps you farming without going back to base." },
    { at: "~19 min", what: "Manta Style", why: "Your damage spikes and you can dispel slows and silences." },
  ],
  teamfight: {
    target: "Enemies already low or disabled, on the edge of the fight.",
    position: "At the edge, with enough Strength to survive a burst.",
    commit: "Shift to Strength the moment you are focused; shift back to Agility to finish kills.",
  },
  strongAgainst: [
    { hero: "puck", why: "Adaptive Strike and high health let you survive his burst and chase him down." },
    { hero: "sniper", why: "Waveform closes the distance in an instant." },
  ],
  weakAgainst: [
    { hero: "earthshaker", why: "Stuns stop you from shifting to Strength in time." },
    { hero: "antimage", why: "Mana Break empties the mana you need to escape." },
  ],
  synergies: [
    { hero: "crystal_maiden", why: "Her aura and slows give you a calm lane to farm in." },
    { hero: "earthshaker", why: "Fissure and Echo Slam hold enemies while you deal damage." },
  ],
  scenarios: [
    {
      id: "morph-shift-to-survive",
      title: "Shift to Strength when they jump you",
      situation: "22:00. A fight starts near the bottom Roshan pit. You are in Agility form with low health.",
      takeaway: "Morphling dies when the shift comes too late. Watch your health, not your damage.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "You are the target",
          text: "Two enemies turn to you. In Agility form you have little health.",
          tokens: [
            { id: "mo", kind: "ally", hero: "morphling", at: [62, 66] },
            { id: "e2", kind: "enemy", label: "2", at: [64.5, 62.8] },
            { id: "e4", kind: "enemy", label: "4", at: [66, 66] },
          ],
          focus: [62, 66],
        },
        {
          title: "Shift and Waveform out",
          text: "Shift to Strength, then Waveform to your team. Come back in Agility once the stuns are used.",
          tokens: [{ id: "mo", kind: "ally", hero: "morphling", at: [56, 71] }, { id: "a5", kind: "ally", label: "5", at: [55, 72.5] }],
          arrows: [{ from: [62, 66], to: [56, 71] }],
        },
      ],
    },
  ],
};

export default hero;
