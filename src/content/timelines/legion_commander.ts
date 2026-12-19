import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Overwhelming Odds offlane",
    "goal": "Take experience, push the wave with Overwhelming Odds, and hit enemy supports.",
    "loop": "Overwhelming Odds the wave and the heroes behind it. Moment of Courage strikes back when they hit you.",
    "tips": [
      "Phase Boots are the usual first boots.",
      "Press the Attack removes debuffs and heals.",
      "Outfight Them! gives armor when allies near you cast spells."
    ],
    "avoid": "Trading hits under the enemy tower.",
    "ahead": "Kill the enemy support with Duel.",
    "behind": "Farm camps with Overwhelming Odds."
  },
  {
    "title": "Blink Dagger and Duels",
    "goal": "Blink Dagger, the usual big item, to start Duels.",
    "loop": "Find a lone hero, blink in, Press the Attack yourself, and Duel.",
    "tips": [
      "Duel heroes you can beat; each win adds damage.",
      "Blade Mail makes their help hurt them.",
      "Ask your support to stun before you Duel."
    ],
    "avoid": "Dueling a hero who is stronger than you.",
    "ahead": "Keep Dueling supports.",
    "behind": "Farm safely and Duel only sure kills."
  },
  {
    "title": "Black King Bar Duels",
    "goal": "Black King Bar so the Duel cannot be stopped.",
    "loop": "Wait for the fight, blink in, Black King Bar, Duel their key hero.",
    "tips": [
      "Press the Attack yourself before Duel.",
      "Duel their carry when they are low.",
      "Fight near your team."
    ],
    "avoid": "Dueling when their saves are ready.",
    "ahead": "Take Roshan and push.",
    "behind": "Defend high ground and Duel heroes who climb."
  },
  {
    "title": "Late game Duels",
    "goal": "Keep winning Duels in big fights.",
    "loop": "Blink onto their weakest key hero, Duel, and kill them.",
    "tips": [
      "Keep buyback.",
      "Push buildings after kills.",
      "Assault Cuirass adds armor and attack speed."
    ],
    "avoid": "Getting stunned during a Duel without Black King Bar.",
    "ahead": "End the game.",
    "behind": "Defend and Duel the hero who walks up first."
  }
];

export default timeline;
