import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Burrowstrike mid",
    "goal": "Last hit, take runes, and stun the enemy mid with Burrowstrike when they walk too close.",
    "loop": "Sand Storm the wave to farm and hide, Burrowstrike a hero who comes close, and hit them while they are stunned.",
    "tips": [
      "Bottle and Phase Boots (pros: about 2-7 minutes).",
      "Burrowstrike is also your escape; save it when you are low.",
      "Stinger slows and lowers armor."
    ],
    "avoid": "Burrowstriking into the enemy tower. You are stuck there after the stun.",
    "ahead": "Rotate to a side lane with Burrowstrike and Epicenter at level 6.",
    "behind": "Farm the wave with Sand Storm and wait for Blink Dagger."
  },
  {
    "title": "Aghanim's Scepter and Epicenter",
    "goal": "Aghanim's Scepter (pros: about 16 minutes) for a stronger fight.",
    "loop": "Farm lanes and camps, then join fights: Epicenter, then Burrowstrike into the group.",
    "tips": [
      "Epicenter is a channel; start it in fog before you jump in.",
      "Sand Storm hides you and hurts enemies near you.",
      "Rotate to side lanes with your team."
    ],
    "avoid": "Starting Epicenter in front of heroes who can stun you; it stops the channel.",
    "ahead": "Gank side lanes and take towers.",
    "behind": "Farm safely and save Epicenter for defending a tower."
  },
  {
    "title": "Blink Dagger and big fights",
    "goal": "Blink Dagger and Black King Bar (pros: about 23-26 minutes).",
    "loop": "Start Epicenter in fog, Blink into the group, Black King Bar, and Burrowstrike them.",
    "tips": [
      "Epicenter pulses hit everyone near you.",
      "Black King Bar lets you stand in the group and not get stopped.",
      "Hit as many heroes as you can with Burrowstrike."
    ],
    "avoid": "Blinking in before your team. Epicenter is strong but does not kill five alone.",
    "ahead": "Take Roshan and push high ground with Epicenter.",
    "behind": "Defend high ground and Epicenter the group on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Octarine Core or Shiva's Guard (pros: about 32 minutes) for more fights.",
    "loop": "Walk with your team, Epicenter in fog, and Blink into the group.",
    "tips": [
      "Keep buyback gold.",
      "Sand Storm keeps you alive while you hit."
    ],
    "avoid": "Being seen before the fight starts.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Epicenter them when they group on the ramp."
  }
];

export default timeline;
