import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Impetus harass and creep army",
    "goal": "Harass the enemy laners with Impetus and take control of a neutral creep with Enchant.",
    "loop": "Hit the enemy laners from range with Impetus, Enchant a strong neutral creep to fight for you, and pull the small camp.",
    "tips": [
      "Impetus does more damage the farther away the target is.",
      "Enchant slows a hero, or takes control of a neutral creep.",
      "Nature's Attendants heals you and allies near you.",
      "A Magic Wand is common early (pros: about 8 minutes)."
    ],
    "avoid": "Standing close to the enemy laners. Impetus is strongest at long range, and you are fragile up close.",
    "ahead": "Rotate to mid with your creep and gank with Enchant slows and Impetus.",
    "behind": "Stay near your tower, heal your carry with Nature's Attendants, and pull waves."
  },
  {
    "title": "Creeps and pick offs",
    "goal": "Pick off heroes with Impetus and Enchant slows, and buy Power Treads (pros: about 23 minutes).",
    "loop": "Take a strong creep, roam with your team, slow a hero with Enchant, and hit them with Impetus from range.",
    "tips": [
      "Enchant a creep with a useful spell, like a stun or an aura.",
      "Heal your team with Nature's Attendants after fights.",
      "Stand at max range so Impetus hits hard.",
      "Ward their jungle before you roam so you can find a target."
    ],
    "avoid": "Chasing heroes into the fog. Enchantress is fragile when caught, and her creeps cannot save her.",
    "ahead": "Take towers with your team after every won fight, with your creeps hitting the tower.",
    "behind": "Defend towers from long range with Impetus, and heal your team with Nature's Attendants after each fight."
  },
  {
    "title": "Aghanim's Scepter and range",
    "goal": "Buy Aghanim's Scepter (pros: about 27 minutes) and hit their team from far away in every fight.",
    "loop": "Stand far behind your team, hit their key hero with Impetus, and slow anyone who jumps on you with Enchant.",
    "tips": [
      "Aghanim's Scepter is the common next item for this hero.",
      "Force Staff and Hurricane Pike help you stay far away.",
      "Ward around Roshan before your team goes there.",
      "Heal your team with Nature's Attendants between fights."
    ],
    "avoid": "Walking into their team to hit someone. Stay at max range, where Impetus hits hardest.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, hitting heroes who push too far with Impetus."
  },
  {
    "title": "Late game range",
    "goal": "Hit their key heroes with Impetus from far away in every big fight and keep your team healed.",
    "loop": "Stand far behind your team, Impetus their carry or support, and slow the hero who jumps on you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Hurricane Pike pushes a jumper away from you.",
      "Nature's Attendants keeps your team healthy in long fights.",
      "Hit the hero farthest from you for the most Impetus damage."
    ],
    "avoid": "Being caught alone. Enchantress dies fast to any hero who reaches her.",
    "ahead": "End the game while their heroes are dead, with your creeps on their buildings.",
    "behind": "Defend your base from range, hitting the first hero who walks up the ramp."
  }
];

export default timeline;
