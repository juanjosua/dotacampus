import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Meat Hook and Rot",
    "goal": "Help your lane with Meat Hook and Rot, and buy Tranquil Boots (pros: about 6 minutes).",
    "loop": "Hook the enemy laner who walks out from behind their creeps, Rot them, and let your carry hit them.",
    "tips": [
      "Meat Hook pulls the first unit it hits back to you.",
      "Rot hurts and slows enemies around you, and hurts you too.",
      "Flesh Heap makes you tankier as the game goes on.",
      "Hook from the fog so they do not see it coming."
    ],
    "avoid": "Throwing hooks into their creeps. Wait for a clear line to the hero you want.",
    "ahead": "Rotate to mid at level 6 and gank with Meat Hook and Dismember.",
    "behind": "Stay near your tower and Hook the hero who dives your carry into your tower."
  },
  {
    "title": "Blink Dagger and catches",
    "goal": "Buy Blink Dagger (pros: about 20 minutes) and catch heroes who walk alone with Dismember.",
    "loop": "Smoke with your team, Blink onto a hero, Dismember them, and turn on Rot while your team hits them.",
    "tips": [
      "Dismember holds a hero and hurts them while you channel.",
      "Blink then Dismember is a catch they cannot dodge.",
      "Ward their jungle before you gank so you can find a target.",
      "Hook one hero out of their team and into yours."
    ],
    "avoid": "Hooking from where they can see you. Stand in the fog so they cannot dodge.",
    "ahead": "Take towers with your team after every won fight, and keep catching heroes with Hook.",
    "behind": "Defend towers with your team and Hook the divers who stand behind their creeps."
  },
  {
    "title": "Team fights",
    "goal": "Catch heroes with Meat Hook in fights, and buy Aether Lens or Glimmer Cape, common items here.",
    "loop": "Stand near your team in the fog, Hook their key hero into your team, and Dismember them.",
    "tips": [
      "Aether Lens adds cast range to Hook and Dismember.",
      "Hook can pull an ally out of danger.",
      "Ward around Roshan before your team goes there.",
      "Rot slows heroes who try to run away."
    ],
    "avoid": "Standing in front of your team. Their stuns stop you before you can hook.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Hook the heroes who walk up first."
  },
  {
    "title": "Late game catches",
    "goal": "Catch their key heroes with Hook and Dismember in every big fight, and buy Force Staff or Aghanim's Scepter.",
    "loop": "Stay in the fog near your team, Hook their carry or support, and Dismember them while your team kills.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Hook an ally out of a fight they cannot win.",
      "Dismember their carry when Black King Bar ends.",
      "Hook from high ground so they cannot see you."
    ],
    "avoid": "Dying first before you throw Hook. Stay in the fog until they commit.",
    "ahead": "End the game while their heroes are dead, with Hook ready for their buybacks.",
    "behind": "Defend your base and Hook the first hero who walks up the ramp."
  }
];

export default timeline;
