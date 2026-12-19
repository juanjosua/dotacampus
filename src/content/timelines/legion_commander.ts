import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Overwhelming Odds offlane",
    "goal": "Survive the offlane with Press the Attack and Moment of Courage, and buy Phase Boots, the common first boots here.",
    "loop": "Hit the enemy laners when they walk up, Overwhelming Odds the wave and heroes together, and stay near the wave.",
    "tips": [
      "Overwhelming Odds hurts every enemy in an area around the spot you pick.",
      "Press the Attack heals an ally, removes debuffs and gives attack speed.",
      "Moment of Courage sometimes hits back and heals you when you are attacked.",
      "Blink Dagger is the most common item for this hero."
    ],
    "avoid": "Fighting early without Duel. Legion is much weaker before level 6 and the first Duel win.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave for experience, heal with Moment of Courage, and wait for level 6 and Duel."
  },
  {
    "title": "Blink Dagger and Duels",
    "goal": "Buy Blink Dagger, a common item here, and win Duels to grow your damage.",
    "loop": "Smoke with your team, Blink onto a hero who stands alone, Press the Attack, and Duel them.",
    "tips": [
      "Duel forces you and a hero to fight; the winner gets more damage forever.",
      "Press the Attack before Duel for attack speed and to remove slows.",
      "Ward their jungle before you gank so you can find a target.",
      "Pick a hero you can kill in a few hits."
    ],
    "avoid": "Dueling a hero you cannot kill. Pick a weak support or a low hero.",
    "ahead": "Take towers with your team after every won fight, and keep Dueling weak heroes.",
    "behind": "Defend towers with your team and Duel the first hero who dives."
  },
  {
    "title": "Black King Bar Duels",
    "goal": "Buy Blade Mail and Black King Bar, common items here, and Duel their carry in fights.",
    "loop": "Blink in, Black King Bar, Press the Attack, and Duel their carry while your team helps.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Blade Mail sends damage back to the hero you Duel.",
      "Ward around Roshan before your team goes there.",
      "Your team can hit the hero you Duel."
    ],
    "avoid": "Dueling their carry before your team is close. They may win the Duel.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Duel the first hero who walks up."
  },
  {
    "title": "Late game Duels",
    "goal": "Win the late game with big Duel damage, and buy Assault Cuirass or Nullifier, common late items.",
    "loop": "Stay hidden near the fight, Blink in, Duel their key hero, and kill them while their team is busy.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Duel their support if their carry is too strong.",
      "Linken's Sphere stops their spells on you.",
      "Aghanim's Scepter is a common item for this hero."
    ],
    "avoid": "Dueling a hero who is too strong. Pick a target you can win against.",
    "ahead": "End the game while their heroes are dead, with Duel ready for their buybacks.",
    "behind": "Defend your base and Duel the first hero who walks up the ramp."
  }
];

export default timeline;
