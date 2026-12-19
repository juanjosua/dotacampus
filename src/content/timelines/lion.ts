import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Earth Spike lane",
    "goal": "Help your carry win the lane with Earth Spike and Hex, and buy Tranquil Boots (pros: about 7 minutes).",
    "loop": "Earth Spike the enemy laners when they stand in line, Hex the one who dives your carry, and pull the small camp.",
    "tips": [
      "Earth Spike stuns every enemy in a line.",
      "Hex turns a hero into a critter that cannot cast or attack.",
      "Mana Drain takes mana from an enemy and gives it to you.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Using Earth Spike and Hex on the same hero at once. Chain them, one after the other.",
    "ahead": "Rotate to mid at level 6 and kill their mid with Spike, Hex and Finger of Death.",
    "behind": "Stay near your tower and keep Hex for the hero who dives your carry."
  },
  {
    "title": "Blink Dagger and Finger",
    "goal": "Buy Blink Dagger (pros: about 19 minutes) and kill heroes with Hex and Finger of Death.",
    "loop": "Smoke with your team, Blink onto a hero, Hex them, Spike them, and Finger them to finish.",
    "tips": [
      "Finger of Death deals huge damage to one hero.",
      "Blink in from the fog so they cannot react.",
      "Ward their jungle before you smoke so you can find a target.",
      "Mana Drain refills your mana between fights."
    ],
    "avoid": "Blinking in on a hero who has a save from their support. Wait for it to be used.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Smoke.",
    "behind": "Defend towers with your team and Hex the first hero who dives under them, so your team can kill them."
  },
  {
    "title": "Disable in fights",
    "goal": "Disable their key hero in every fight, and stay alive with Glimmer Cape or Force Staff, common items here.",
    "loop": "Stand behind your team, Spike the group, Hex their carry, and Finger the hero who is low.",
    "tips": [
      "Glimmer Cape saves an ally or yourself from magic damage.",
      "Force Staff moves you out of danger.",
      "Ward before Roshan and fight in narrow places.",
      "Hex their carry when their Black King Bar has ended."
    ],
    "avoid": "Standing in front of your team. Lion has low health and dies fast.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Hex the first hero who comes up."
  },
  {
    "title": "Late game support",
    "goal": "Keep Hex and Spike for their carry in every big fight and stay alive until the fight starts.",
    "loop": "Stand behind your team, wait for their carry to jump, then Hex them and Spike the group.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aether Lens and Eul's Scepter are common late items.",
      "Hex their carry before they hit your team.",
      "Finger the hero who runs away low."
    ],
    "avoid": "Dying first before you use your disables. Their team will try to kill you first.",
    "ahead": "End the game while their heroes are dead, with Hex ready for their buybacks.",
    "behind": "Defend your base and Hex the first hero who walks up the ramp."
  }
];

export default timeline;
