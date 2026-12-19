import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Frostbite and Crystal Nova lane",
    "goal": "Keep your carry farming, root enemies with Frostbite, and give mana with Arcane Aura.",
    "loop": "Frostbite a hero who walks up to trade, then Crystal Nova them to slow them so your carry can hit.",
    "tips": [
      "Tranquil Boots (pros: about 9 minutes).",
      "Arcane Aura gives your team mana; your carry can use more spells.",
      "Crystal Nova also gives vision of the area for a short time."
    ],
    "avoid": "Standing in front of your creeps. Crystal Maiden is slow and has no escape.",
    "ahead": "Rotate to mid with Frostbite and Crystal Nova.",
    "behind": "Stay near your tower, ward, and keep your carry safe."
  },
  {
    "title": "Freezing Field and fights",
    "goal": "Aghanim's Shard (pros: about 19 minutes) and wards around the map.",
    "loop": "Ward before fights, Frostbite a hero, and Freezing Field when the enemy cannot reach you.",
    "tips": [
      "Freezing Field is a channel; any stun stops it.",
      "Stand behind trees or high ground while you channel.",
      "Glimmer Cape (pros: about 26 minutes) keeps you safe while you channel."
    ],
    "avoid": "Starting Freezing Field in front of a hero who can stun you.",
    "ahead": "Help your team take towers and ward ahead so nobody gets caught.",
    "behind": "Defend under your towers with Freezing Field."
  },
  {
    "title": "Blink Dagger and big Freezing Fields",
    "goal": "Blink Dagger (pros: about 24 minutes) to place Freezing Field well.",
    "loop": "Wait for the fight to start, blink into the group, and Freezing Field.",
    "tips": [
      "Black King Bar (pros: about 34 minutes) keeps you channeling.",
      "Force Staff saves an ally.",
      "Ward around Roshan."
    ],
    "avoid": "Blinking in before their stuns are used.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Freezing Field on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Ghost Scepter or Black King Bar (pros: about 29-34 minutes) to stay alive.",
    "loop": "Ward, walk with your team, and Freezing Field the group.",
    "tips": [
      "Keep buyback gold.",
      "Arcane Aura keeps your team's mana up."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
