import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stroke of Fate lane",
    "goal": "Help your carry win the lane with Stroke of Fate and Phantom's Embrace.",
    "loop": "Stroke of Fate the enemy laners when they stand in a line, Phantom's Embrace the one who walks up, and pull the small camp.",
    "tips": [
      "Stroke of Fate hurts and slows every enemy in a line, and grows stronger with each hit.",
      "Phantom's Embrace silences a hero and hurts them if nobody kills the phantom.",
      "Ink Swell lets an ally move fast and stuns enemies around them at the end.",
      "A Magic Wand is common early (pros: about 10 minutes)."
    ],
    "avoid": "Casting Phantom's Embrace on a hero who can kill the phantom quickly with an area spell.",
    "ahead": "Rotate to mid at level 6 and gank with Soulbind and Phantom's Embrace.",
    "behind": "Stay near your tower, save your carry with Ink Swell, and pull waves."
  },
  {
    "title": "Soulbind and ganks",
    "goal": "Use Soulbind at level 6 to link two heroes, and buy Arcane Boots (pros: about 15 minutes).",
    "loop": "Smoke with your team, Soulbind two enemies who stand close, and cast your spells so both get hit.",
    "tips": [
      "Soulbind links two enemies; your targeted spells hit both.",
      "Ink Swell on a tanky ally makes them start the fight for you.",
      "Ward their jungle before you gank so you can find a target.",
      "Stroke of Fate hits both linked heroes."
    ],
    "avoid": "Soulbinding heroes who can walk apart at once. Link heroes who are stuck or close.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Soulbind on two heroes.",
    "behind": "Defend towers with your team, and Ink Swell an ally so they stun the divers."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Buy Blink Dagger (pros: about 27 minutes) and catch two heroes at once with Soulbind.",
    "loop": "Blink close, Soulbind two heroes, Phantom's Embrace one of them, and Stroke of Fate the line.",
    "tips": [
      "Blink lets you reach two heroes standing together.",
      "Glimmer Cape keeps you alive after you cast.",
      "Ward around Roshan before your team goes there.",
      "Ink Swell your initiator so they stun on arrival."
    ],
    "avoid": "Blinking in before your team is ready to follow. Your spells do not kill alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Soulbind heroes who walk up together."
  },
  {
    "title": "Late game support",
    "goal": "Link their key heroes with Soulbind in every big fight and keep your team safe with Ink Swell.",
    "loop": "Stay behind your team, wait for two enemies to stand close, Soulbind them, and silence their carry with Phantom's Embrace.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter is a common late item.",
      "Soulbind their carry with their support to silence both.",
      "Ink Swell can turn an ally into a stun bomb."
    ],
    "avoid": "Dying first before you cast Soulbind. Stay hidden behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Soulbind ready for their buybacks.",
    "behind": "Defend your base and Soulbind the first two heroes who walk up the ramp."
  }
];

export default timeline;
