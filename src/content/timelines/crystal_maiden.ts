import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Frostbite and Crystal Nova lane",
    "goal": "Help your carry win the lane with Frostbite and Crystal Nova, and buy Tranquil Boots (pros: about 9 minutes).",
    "loop": "Frostbite the enemy laner who walks up, Crystal Nova both laners when they stand close, and pull the small camp.",
    "tips": [
      "Frostbite roots a hero in place and hurts them over time.",
      "Crystal Nova hurts and slows every enemy in an area.",
      "Arcane Aura gives your whole team more mana regen.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Standing too far forward. Crystal Maiden is slow and dies fast when caught.",
    "ahead": "Rotate to mid at level 6 and gank with Frostbite and Crystal Nova.",
    "behind": "Stay near your tower, Frostbite the hero who dives your carry, and pull waves."
  },
  {
    "title": "Freezing Field and fights",
    "goal": "Use Freezing Field at level 6 in fights, and buy Aghanim's Shard (pros: about 19 minutes).",
    "loop": "Smoke with your team, Frostbite a target, and channel Freezing Field once their stuns are used.",
    "tips": [
      "Freezing Field slows and hurts every enemy around you while you channel.",
      "Glimmer Cape keeps you safe while you channel.",
      "Ward their jungle before you gank so you can find a target.",
      "Crystal Nova first so they cannot walk out of the Field."
    ],
    "avoid": "Channelling Freezing Field while their stuns are still ready. They break it in a second.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Frostbite.",
    "behind": "Defend towers with your team and Frostbite the first hero who dives under your tower."
  },
  {
    "title": "Blink Dagger and big Freezing Fields",
    "goal": "Buy Blink Dagger (pros: about 24 minutes) and Blink into their team with Freezing Field.",
    "loop": "Wait in the fog near the fight, Blink in when they group, and channel Freezing Field while your team hits.",
    "tips": [
      "Blink in after their stuns are used.",
      "Black King Bar lets you finish the channel.",
      "Ward around Roshan before your team goes there.",
      "Force Staff saves you or an ally."
    ],
    "avoid": "Blinking in before their stuns are used. You die before the Field does damage.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Freezing Field the group that walks up together."
  },
  {
    "title": "Late game support",
    "goal": "Keep your team's mana up with Arcane Aura and hurt their whole team with Freezing Field.",
    "loop": "Stay behind your team, Frostbite their jumper, and Blink in with Freezing Field when they group.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Black King Bar are common late items.",
      "Frostbite their carry when they jump on your team.",
      "Freezing Field their ramp when your team pushes."
    ],
    "avoid": "Dying first before you cast Freezing Field. Stay hidden until they commit.",
    "ahead": "End the game while their heroes are dead, with Freezing Field ready for their buybacks.",
    "behind": "Defend your base and Freezing Field the group that walks up the ramp."
  }
];

export default timeline;
