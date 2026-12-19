import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Whip lane",
    "goal": "Help your lane with Tame the Beasts and Impalement Arts, and buy Boots of Speed (pros: about 6 minutes).",
    "loop": "Whip the enemy laners when they stand close, throw Impalement Arts at the one who walks up, and pull the small camp.",
    "tips": [
      "Tame the Beasts cracks a whip that hurts and frightens enemies.",
      "Impalement Arts throws a dagger that makes a hero bleed over time.",
      "Escape Act hides an ally in a box and lets them leave fast.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Using Escape Act too late. Box your ally before their stuns land, not after.",
    "ahead": "Rotate to mid at level 6 and gank with Wheel of Wonder.",
    "behind": "Stay near your tower and save Escape Act for your carry when they are dived."
  },
  {
    "title": "Wheel of Wonder fights",
    "goal": "Use Wheel of Wonder at level 6 to stop their team, and gank lanes with your mid.",
    "loop": "Smoke with your team, roll the Wheel at their group, and whip and stab them while they are stuck.",
    "tips": [
      "Wheel of Wonder stops every enemy who looks at it.",
      "Roll it where their team will turn to see it.",
      "Ward their jungle before you smoke so you can find a target.",
      "Escape Act saves an ally who is caught."
    ],
    "avoid": "Rolling the Wheel where their team already walked past it. They must face it.",
    "ahead": "Take towers with your team after every won fight, and gank again as soon as the Wheel is ready.",
    "behind": "Defend towers with your team, and save allies who are caught with Escape Act."
  },
  {
    "title": "Blink and Wheel",
    "goal": "Buy Blink Dagger (pros: about 27 minutes) and start fights with Wheel of Wonder from a good angle.",
    "loop": "Blink to the side of their team, roll the Wheel, and keep your team alive with Escape Act.",
    "tips": [
      "Blink gives you a better angle for the Wheel.",
      "Box their target ally just before the stun lands.",
      "Ward before Roshan and fight in narrow places.",
      "Eul's Scepter is a common item here."
    ],
    "avoid": "Blinking in before your team is in range. The Wheel is wasted if nobody hits the stopped heroes.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where the Wheel stops heroes who walk up together."
  },
  {
    "title": "Late game showman",
    "goal": "Stop their team with Wheel of Wonder in every big fight and keep your carry alive with Escape Act.",
    "loop": "Stay behind your team, roll the Wheel when they group up, and box the ally they jump on before their stuns land.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Aeon Disk are common late items.",
      "Roll the Wheel up their ramp before your team walks up.",
      "Escape Act on your carry can save the whole fight."
    ],
    "avoid": "Dying first before you roll the Wheel. Stay hidden until their team commits.",
    "ahead": "End the game while their heroes are dead, with the Wheel ready for their buybacks.",
    "behind": "Defend your base with the Wheel on the ramp and Escape Act on the ally they jump."
  }
];

export default timeline;
