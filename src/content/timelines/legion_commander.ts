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
    "avoid": "Trading hits under the enemy tower. The tower hits harder than Moment of Courage heals.",
    "ahead": "Kill the enemy support with Duel once you reach level 6.",
    "behind": "Farm the camps near your lane with Overwhelming Odds and wait for Blink Dagger."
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
    "ahead": "Keep Dueling supports and lone cores; every win makes the next Duel easier.",
    "behind": "Farm safely and Duel only heroes you are sure to kill."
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
    "avoid": "Dueling when their saves, such as Glimmer Cape or Shallow Grave, are still ready.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and Duel heroes who climb."
  },
  {
    "title": "Late game Duels",
    "goal": "Keep winning Duels in big fights; each win makes you stronger for the rest of the game.",
    "loop": "Blink onto their weakest key hero, Duel, and kill them.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after every kill.",
      "Assault Cuirass adds armor and attack speed."
    ],
    "avoid": "Getting stunned during a Duel without Black King Bar.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend and Duel the hero who walks up first."
  }
];

export default timeline;
