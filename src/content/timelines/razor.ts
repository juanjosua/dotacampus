import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Static Link offlane",
    "goal": "Take experience and steal damage from the enemy core with Static Link.",
    "loop": "Static Link the enemy core when they stand close; you take their damage. Plasma Field hits heroes near you twice.",
    "tips": [
      "Power Treads is a common early item (pros: about 7 minutes).",
      "Storm Surge makes you move faster all the time.",
      "Eye of the Storm at level 6 hits the weakest enemy near you."
    ],
    "avoid": "Static Linking a hero who can run away before the link drains.",
    "ahead": "Kill the enemy support with Static Link and Plasma Field, then push their tower.",
    "behind": "Farm the camps near your lane and keep Static Link for when they dive."
  },
  {
    "title": "Yasha, Blade Mail and Eye of the Storm",
    "goal": "Yasha and Blade Mail (pros: about 16 minutes) so you can walk into fights and stay there.",
    "loop": "Farm a lane, then walk to a fight: Static Link their carry, keep Eye of the Storm on, and stay close so Plasma Field hits twice.",
    "tips": [
      "Eye of the Storm lowers armor on buildings too; turn it on when you push a tower.",
      "Static Link only works while you stay close; Storm Surge keeps you near the hero.",
      "Blade Mail returns damage to the heroes who hit you."
    ],
    "avoid": "Static Linking a support. Steal damage from the hero who hits hardest.",
    "ahead": "Take towers with your team; Eye of the Storm makes buildings fall fast.",
    "behind": "Farm the lanes near your towers and fight there, where they must walk to you."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 25 minutes) so stuns cannot stop you from staying next to the hero you linked.",
    "loop": "Walk in with your team, Black King Bar, Static Link their carry, and hit them while Eye of the Storm hits whoever is weakest.",
    "tips": [
      "Manta Style (pros: about 22 minutes) removes slows and adds illusions.",
      "Hit the hero you linked; they are now much weaker than you.",
      "Push buildings after every won fight with Eye of the Storm."
    ],
    "avoid": "Linking a hero who can blink away right away. Wait until their escape is used.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and link the carry who walks up the ramp first."
  },
  {
    "title": "Late game fights",
    "goal": "Sange and Yasha (pros: about 24 minutes) and items that keep you alive in long fights.",
    "loop": "Walk with your team, Static Link their carry when the fight starts, and stand where Plasma Field hits the group.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Static Link wins long fights; stay alive and keep the link up.",
      "Their carry is much weaker for a few seconds after your link; hit them then."
    ],
    "avoid": "Getting caught alone in a side lane. Razor is strong in fights, not alone against stuns.",
    "ahead": "End the game while their carry is dead, with Static Link ready for the one who buys back.",
    "behind": "Defend your base and link their carry as they climb the ramp."
  }
];

export default timeline;
