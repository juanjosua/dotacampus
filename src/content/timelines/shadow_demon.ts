import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Disruption and Shadow Poison lane",
    "goal": "Harass with Shadow Poison, save your carry with Disruption, and set up kills.",
    "loop": "Shadow Poison stacks on heroes; release the stacks for big damage. Disruption hides a hero for a few seconds and makes two illusions of them.",
    "tips": [
      "Boots of Speed (pros: about 8 minutes) and Arcane Boots (about 13).",
      "Disruption your own carry to save them from a stun or a kill.",
      "Demonic Purge at level 6 slows and removes buffs."
    ],
    "avoid": "Releasing Shadow Poison with only one stack. Build stacks first for big damage.",
    "ahead": "Walk to mid with Disruption and Shadow Poison ready, and set up a kill for your mid hero.",
    "behind": "Stay near your tower, ward your side, and keep your carry farming with Disruption ready."
  },
  {
    "title": "Ganks and saves",
    "goal": "Buy Solar Crest (pros: about 23 minutes) to help your carry, and gank with your team.",
    "loop": "Disruption an enemy hero, have your team stand where they will appear, then Shadow Poison and Purge them as they come out.",
    "tips": [
      "Disruption illusions of the enemy fight for you.",
      "Demonic Purge removes buffs such as shields and heals.",
      "Ward the enemy jungle before your team moves in."
    ],
    "avoid": "Using Disruption on an enemy who is about to die. It saves them for a few seconds.",
    "ahead": "Keep ganking with your team, take towers after every won fight, and ward deeper.",
    "behind": "Defend towers with your team and save your carry with Disruption when they dive."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger (pros: about 26 minutes) to reach allies who need a save.",
    "loop": "Wait behind your team, Disruption the ally the enemy jumps on, and Shadow Poison the enemy group many times.",
    "tips": [
      "Demonic Purge their carry before they hit your team.",
      "Release Shadow Poison when each enemy has several stacks.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward. You are your team's save; die last.",
    "ahead": "Take Roshan with your team after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Poison the group as they climb the ramp."
  },
  {
    "title": "Late game saves",
    "goal": "Aeon Disk (pros: about 38 minutes) so you survive when they jump on you first.",
    "loop": "Stay near your carry, Disruption them when they are caught, and Purge the enemy carry when the fight starts.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Disruption can also save an ally from a big ultimate.",
      "Aether Lens (pros: about 42 minutes) lets you cast from farther away."
    ],
    "avoid": "Dying first in a fight. Stay back until you see who the enemy wants to kill.",
    "ahead": "End the game while their heroes are dead, with Disruption ready for the carry who buys back.",
    "behind": "Defend your base and save your carry with Disruption until the fight turns your way."
  }
];

export default timeline;
