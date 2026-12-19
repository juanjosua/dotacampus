import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Charge of Darkness roams",
    "goal": "Help your lane win, then Charge to other lanes to catch heroes who stand alone.",
    "loop": "Charge of Darkness at a hero anywhere on the map; it stuns them when you arrive. Greater Bash knocks them back and stuns with your hits.",
    "tips": [
      "Phase Boots makes your Charge ganks faster (pros: about 12 minutes).",
      "Bulldoze makes you fast and hard to slow.",
      "Nether Strike at level 6 jumps to a hero and bashes them."
    ],
    "avoid": "Charging a hero who stands next to their team. You arrive alone into four heroes.",
    "ahead": "Keep charging lone heroes in the side lanes; each kill helps your cores.",
    "behind": "Stay near your lane, ward your side, and keep your carry farming until level 6."
  },
  {
    "title": "Charge ganks with your team",
    "goal": "Drum of Endurance (pros: about 19 minutes) to move your team faster.",
    "loop": "Tell your team which hero you will Charge, start the Charge from fog, then Nether Strike and bash them while your team arrives.",
    "tips": [
      "Charge gives your team vision of the target while you run.",
      "Enemies see you coming; Charge from far so they have less time to react.",
      "Ward the enemy jungle so you can see who is alone."
    ],
    "avoid": "Charging through Sentry Wards and stuns that stop the Charge on the way.",
    "ahead": "Keep ganking with your team and take the tower after every kill.",
    "behind": "Defend towers with your team and Charge the hero who dives deepest."
  },
  {
    "title": "Shadow Blade and fights",
    "goal": "Shadow Blade (pros: about 23 minutes) to walk up to the fight unseen.",
    "loop": "Walk invisible to their support or spell caster, Nether Strike them, and bash them until your team joins.",
    "tips": [
      "Charge the backline hero; their front line is too tough for you.",
      "Bulldoze to run away after the fight turns.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward. You are a strong starter, not a hero who wins fights alone.",
    "ahead": "Take Roshan with your team after a won fight and push high ground.",
    "behind": "Defend high ground and Charge the hero who walks up the ramp first."
  },
  {
    "title": "Late game catches",
    "goal": "Eul's Scepter (pros: about 27 minutes) to save yourself and stop a key hero.",
    "loop": "Hide near the fight, Charge their support or carry when the fight starts, and bash them until they die.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Charge a hero who teleports to defend; the stun stops the teleport.",
      "Catch heroes who walk to ward late in the game."
    ],
    "avoid": "Dying first in a fight. Wait until your team is close before you Charge.",
    "ahead": "End the game while their heroes are dead, with Charge ready for the hero who buys back.",
    "behind": "Defend your base and catch the hero who walks too far forward."
  }
];

export default timeline;
