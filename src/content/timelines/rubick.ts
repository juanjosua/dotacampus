import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fade Bolt and Telekinesis lane",
    "goal": "Help your lane with Fade Bolt and Telekinesis, and buy Boots of Speed (pros: about 6 minutes).",
    "loop": "Fade Bolt the enemy laners and creeps when it hits both, Telekinesis a hero your carry can hit, and pull the small camp.",
    "tips": [
      "Fade Bolt jumps between enemies, hurts them, and lowers their attack damage.",
      "Telekinesis lifts a hero, then drops them and stuns enemies near the spot.",
      "Arcane Supremacy makes your spells hurt more and reach farther.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Standing in front of your carry. Rubick has little health and dies fast.",
    "ahead": "Rotate to mid at level 6 and gank with Telekinesis and a stolen spell.",
    "behind": "Stay near your tower and Telekinesis the hero who dives your carry."
  },
  {
    "title": "Steal big spells",
    "goal": "Steal their best spells with Spell Steal and use them back on their team.",
    "loop": "Watch their spells in a fight, steal the big one with Spell Steal, and use it on their group.",
    "tips": [
      "Spell Steal copies the last spell an enemy hero cast.",
      "Keep a strong stolen spell for the next fight.",
      "Ward their jungle before you gank so you can find a target.",
      "Telekinesis can throw a hero into your team."
    ],
    "avoid": "Stealing a weak spell just before the big fight. Wait for their best one.",
    "ahead": "Take towers with your team after every won fight, and keep your stolen spell ready.",
    "behind": "Defend towers with your team and steal the spell they used to dive."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Buy Blink Dagger (pros: about 27 minutes) and use their best spells against them in fights.",
    "loop": "Wait behind your team, steal their big spell, Blink in, and cast it on their group.",
    "tips": [
      "Aether Lens adds cast range to your spells.",
      "Telekinesis their carry when they jump in.",
      "Ward around Roshan before your team goes there.",
      "Steal spells that hit many heroes at once."
    ],
    "avoid": "Blinking in with no good spell stolen. Wait for their big spell first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and steal the spell they open with."
  },
  {
    "title": "Late game support",
    "goal": "Steal and use their best spells in every big fight, and keep Telekinesis for their carry.",
    "loop": "Stay behind your team, steal their key spell, and cast it back on their group when your team goes in.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Telekinesis their carry when Black King Bar ends.",
      "Steal their big team fight spell before the fight starts.",
      "Stand far behind your team so you live long enough."
    ],
    "avoid": "Dying first before you use your stolen spell. Stay far behind your team.",
    "ahead": "End the game while their heroes are dead, with a stolen spell ready for their buybacks.",
    "behind": "Defend your base and steal the spell they use on the ramp."
  }
];

export default timeline;
