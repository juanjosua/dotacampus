import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Onslaught offlane",
    "goal": "Bully the enemy safe lane with Trample and Onslaught, and get Phase Boots early (pros: about 6 minutes).",
    "loop": "Trample through the enemy laners when they come for creeps, Onslaught the one who stands apart, and stay on the wave for experience.",
    "tips": [
      "Trample hurts every enemy you walk over, so walk through both laners and the creeps.",
      "Onslaught charges in a line and stuns the first hero it hits; charge longer for more distance.",
      "Uproar stacks when you take damage; release it to push enemies back and gain armor.",
      "A Magic Wand is common early because the lane is full of spells (pros: about 9 minutes)."
    ],
    "avoid": "Charging into the lane when their support is missing from the map. Onslaught leaves you deep with no way back.",
    "ahead": "Push their T1, then rotate to mid with Onslaught to set up a kill for your mid player.",
    "behind": "Stay near the wave, take experience with Trample, and wait for level 6 before you try to fight."
  },
  {
    "title": "Blink Dagger and Pulverize",
    "goal": "Buy Blink Dagger (pros: about 19 minutes) and use Pulverize to hold their most important hero.",
    "loop": "Smoke with your team, Blink onto a hero, Pulverize them, and Trample through the group while your team hits.",
    "tips": [
      "Pulverize holds the target and slams them, hurting enemies around them too.",
      "Blink and Pulverize is a sure catch on a hero without a quick save.",
      "Onslaught is also a fast way out after the fight.",
      "Ward the jungle before you smoke so you know where they stand."
    ],
    "avoid": "Pulverizing a hero when their team can stun you at once. The channel breaks and you are left in their team.",
    "ahead": "Take towers with your team after every won fight, and invade their jungle with Smoke.",
    "behind": "Defend towers and look for one hero who walks too far forward to Pulverize."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 22 minutes) and start every fight on the hero their team needs most.",
    "loop": "Blink in, turn on Black King Bar, Pulverize their key hero, and Trample through the group.",
    "tips": [
      "Black King Bar lets you finish Pulverize without being stopped.",
      "Aghanim's Scepter comes next (pros: about 30 minutes) and adds more fight power.",
      "Uproar gives armor when you are hit hard; use it in the middle of fights.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Starting a fight when your team is too far to follow. You will die alone in their team.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where you can Pulverize a hero who dives too far."
  },
  {
    "title": "Late game tank",
    "goal": "Start every big fight and soak their spells with Heart of Tarrasque (pros: about 32 minutes) and Shiva's Guard.",
    "loop": "Blink in first, Black King Bar, Pulverize their carry, and keep Trampling while your team kills.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Heart of Tarrasque and Shiva's Guard make you hard to kill.",
      "Pulverize their carry when their Black King Bar has ended.",
      "Onslaught can stop a hero who runs away low."
    ],
    "avoid": "Blinking in before their big spells are seen. Bait them out with a ward or a hero first.",
    "ahead": "End the game while their heroes are dead, with Trample on their buildings.",
    "behind": "Defend your base and Pulverize the first hero who comes up the ramp."
  }
];

export default timeline;
