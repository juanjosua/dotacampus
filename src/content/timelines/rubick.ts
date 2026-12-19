import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fade Bolt and Telekinesis lane",
    "goal": "Harass with Fade Bolt, set up kills with Telekinesis, and protect your carry.",
    "loop": "Fade Bolt bounces between enemies and lowers their damage. Telekinesis lifts a hero and drops them where you want.",
    "tips": [
      "Boots of Speed (pros: about 6 minutes).",
      "Spell Steal at level 6 copies the last spell an enemy cast.",
      "Arcane Supremacy makes your spells stronger."
    ],
    "avoid": "Keeping a weak stolen spell when a strong one is about to be cast. Watch what they use.",
    "ahead": "Walk to mid with Telekinesis and Fade Bolt.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Steal big spells",
    "goal": "Arcane Boots (pros: about 12 minutes) and Essence Distiller (about 16) for mana.",
    "loop": "Stand behind your team, watch the enemy cast their big spells, steal the best one, and use it back on them.",
    "tips": [
      "Steal the ultimate of their initiator or their best area spell.",
      "Telekinesis a hero into your team or away from your carry.",
      "Ward the enemy jungle before your team moves."
    ],
    "avoid": "Standing too close to the fight. You must stay alive to steal and cast.",
    "ahead": "Keep ganking with your team and take towers.",
    "behind": "Defend towers and steal the spell they use to dive."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger (pros: about 27 minutes) to use stolen spells from the best spot.",
    "loop": "Wait for the enemy to use a big spell, steal it, blink to where it hits the most heroes, and cast it.",
    "tips": [
      "Telekinesis the hero who jumps on your team.",
      "Fade Bolt the group to lower their damage.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward. You have no escape.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and steal the spell they use to start the fight."
  },
  {
    "title": "Late game support",
    "goal": "Aether Lens (pros: about 31 minutes) for more range on your spells.",
    "loop": "Stay behind your team, steal their best spell each fight, and use it at the right time.",
    "tips": [
      "Keep buyback gold.",
      "A stolen ultimate can win the last fights; keep it for the big fight.",
      "Telekinesis their carry away from your team."
    ],
    "avoid": "Dying first in a fight. You steal spells only if you are alive to see them.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and steal their big spell to turn the fight."
  }
];

export default timeline;
