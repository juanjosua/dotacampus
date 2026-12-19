import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Whirling Death offlane",
    "goal": "Survive the offlane with Reactive Armor and Timber Chain, take experience, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Hit the creeps and the enemy carry with Whirling Death, chain away to the trees when they come at you, and stay near the wave.",
    "tips": [
      "Whirling Death hurts everything around you and lowers the strength of heroes it hits.",
      "Timber Chain pulls you to a tree and hurts enemies on the way.",
      "Reactive Armor stacks armor and regen every time you are hit.",
      "A Magic Wand is common early (pros: about 5 minutes)."
    ],
    "avoid": "Chaining into the enemy lane when their support is missing. Your mana is low and you cannot get out twice.",
    "ahead": "Push their T1 with your support and take their jungle camps with Whirling Death.",
    "behind": "Stay near the wave and the trees, take experience, and chain away from every gank."
  },
  {
    "title": "Kaya and Sange and Chakram",
    "goal": "Finish Kaya and Sange (pros: about 17 minutes) and use Chakram to farm and fight.",
    "loop": "Farm camps and lanes with Chakram and Whirling Death, join fights near you, and chain out when the fight turns.",
    "tips": [
      "Chakram slows and burns enemies inside it while you hold it out.",
      "Kaya and Sange makes your spells hit harder and keeps you alive.",
      "Fight near trees so you always have a way out.",
      "Ward the jungle so you see who comes."
    ],
    "avoid": "Fighting in open ground with no trees. Timber Chain needs trees to save you.",
    "ahead": "Take towers with your team after every won fight, and push lanes with Chakram.",
    "behind": "Farm near your towers and the trees, and join fights only when your team is close."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 24 minutes) and Blink Dagger (pros: about 25 minutes), and stand in the middle of fights.",
    "loop": "Blink into their team, Black King Bar, Whirling Death the group, and keep Chakram on them while Reactive Armor stacks.",
    "tips": [
      "Reactive Armor makes you very hard to kill when many enemies hit you.",
      "Whirling Death lowers the strength of their cores, making them weaker.",
      "Ward around Roshan before your team goes there.",
      "Chain out when the fight is lost."
    ],
    "avoid": "Going in before your team is close. You are tanky, but not enough to fight five alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and the trees, where you can chain away."
  },
  {
    "title": "Late game tank",
    "goal": "Tank big fights with Heart of Tarrasque (pros: about 32 minutes) and keep hurting their team with Chakram.",
    "loop": "Stand in the middle of fights with Reactive Armor stacked, keep Chakram on their group, and Whirling Death their cores.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse and Overwhelming Blink are common late items.",
      "Chakram on their high-ground ramp hurts them as they defend.",
      "Chain away from a lost fight to save your buyback."
    ],
    "avoid": "Dying first before your armor stacks. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Chakram on their buildings and creeps.",
    "behind": "Defend your base with Chakram on the ramp and chain away when they dive."
  }
];

export default timeline;
