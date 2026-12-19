import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Earth Spike and Hex lane",
    "goal": "Stun with Earth Spike, Hex a hero who dives, and set up kills for your carry.",
    "loop": "Earth Spike a hero in a line with creeps, then Hex them so your carry can hit. Mana Drain gives you mana from enemies.",
    "tips": [
      "Tranquil Boots (pros: about 7 minutes).",
      "Finger of Death at level 6 kills low heroes.",
      "Mana Drain can also break illusions."
    ],
    "avoid": "Using all your mana on harass and having none for Hex.",
    "ahead": "Rotate to mid with Earth Spike and Hex.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Blink Dagger and ganks",
    "goal": "Blink Dagger (pros: about 19 minutes) to catch heroes.",
    "loop": "Smoke with your team, blink onto a hero, Hex, Earth Spike, and Finger of Death.",
    "tips": [
      "Hex stops a hero from casting.",
      "Finger of Death grows with every kill.",
      "Ward the enemy jungle."
    ],
    "avoid": "Blinking in alone. Your spells set up kills; your team must be there to finish them.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Defend towers and Hex the hero who dives."
  },
  {
    "title": "Glimmer Cape and fights",
    "goal": "Glimmer Cape (pros: about 28 minutes) to stay alive.",
    "loop": "Stand back, blink in when the fight starts, Hex their key hero, and Earth Spike the group.",
    "tips": [
      "Force Staff (pros: about 29 minutes) saves an ally.",
      "Ward around Roshan.",
      "Finger of Death a low hero."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Hex the hero who climbs."
  },
  {
    "title": "Late game support",
    "goal": "Aether Lens (pros: about 31 minutes) for more range.",
    "loop": "Ward, walk with your team, and Hex their carry.",
    "tips": [
      "Keep buyback gold.",
      "Aghanim's Shard (pros: about 31 minutes) gives more power."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
