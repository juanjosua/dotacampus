import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Quiet lane, Agility up",
    "goal": "Last hit well with Attribute Shift on Agility and stay alive with Waveform.",
    "loop": "Hit creeps, Adaptive Strike a hero who comes close, and Waveform away from ganks.",
    "tips": [
      "Shift to Strength when you are low; it gives you back health quickly.",
      "Power Treads (pros: about 6 minutes) and Vladmir's Offering (about 11) for farm and health.",
      "Farm the camps near your lane."
    ],
    "avoid": "Waveforming forward without enough Strength to survive.",
    "ahead": "Push the lane and farm the enemy small camp.",
    "behind": "Farm the jungle and wait for Manta Style."
  },
  {
    "title": "Yasha, Manta Style and farm",
    "goal": "Yasha and Manta Style (pros: about 15-19 minutes).",
    "loop": "Farm lanes and camps, and join fights where you can Adaptive Strike and Waveform away.",
    "tips": [
      "Morph replicates an enemy hero; use it for their spells.",
      "Manta Style clears silences and slows.",
      "Keep Waveform to escape."
    ],
    "avoid": "Fighting without Strength to tank the first stun.",
    "ahead": "Group with your team and take towers; Adaptive Strike and Waveform finish heroes who run.",
    "behind": "Farm the safe side of the map and keep Strength high until Linken's Sphere."
  },
  {
    "title": "Linken's Sphere and the stat dance",
    "goal": "Linken's Sphere (pros: about 26 minutes) so the first stun aimed at you is blocked.",
    "loop": "Shift to Agility while you hit, then to Strength the moment they focus you. Waveform in to hit, Waveform out when you are low.",
    "tips": [
      "Morph copies an enemy hero; take one with a strong stun or escape.",
      "Aghanim's Scepter (pros: about 27 minutes) and Butterfly (about 29) add damage and survival.",
      "Adaptive Strike stuns more when you have more Strength than Agility."
    ],
    "avoid": "Getting caught on full Agility. You have high damage but very little health.",
    "ahead": "Take Roshan; the Aegis lets you play full Agility in the next fight.",
    "behind": "Defend high ground and pick off heroes who walk up the ramp."
  },
  {
    "title": "Late game carry",
    "goal": "Eye of Skadi and Black King Bar (pros: about 31-34 minutes) to fight through control.",
    "loop": "Wait for the fight, Waveform onto their weakest core, hit with Agility, and swap to Strength before you die.",
    "tips": [
      "Keep mana for Waveform; it is your only escape.",
      "Keep buyback gold.",
      "Hit heroes who run; Waveform catches them."
    ],
    "avoid": "Walking alone in fog without your team. One chain of stuns kills you.",
    "ahead": "Push the last towers while their carry is dead.",
    "behind": "Defend your base and fight only after they use their big spells."
  }
];

export default timeline;
