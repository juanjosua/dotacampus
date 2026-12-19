import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Offlane with Crush",
    "goal": "Survive the offlane, keep the enemy carry under pressure, and get Power Treads (pros: about 8 minutes).",
    "loop": "Hit the enemy carry when they go for creeps, Crush both laners when they stand close, and run with Guardian Sprint when you are ganked.",
    "tips": [
      "Slithereen Crush stuns and slows every enemy around you.",
      "Guardian Sprint makes you very fast for a few seconds, to chase or to escape.",
      "Slardar is stronger near the river: fight there when you can.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Guardian Sprint to chase a hero under their tower. The tower and their support will kill you before you reach them.",
    "ahead": "Take their T1 with your support, then smoke to mid and Crush their mid hero.",
    "behind": "Stay near the wave, take experience, and save Crush for the hero who dives you."
  },
  {
    "title": "Blink Dagger fights",
    "goal": "Buy Blink Dagger early (pros: about 13 minutes) and catch heroes with Crush and Corrosive Haze.",
    "loop": "Smoke with your team, Blink onto a hero, Crush them, Haze the key target, and hit with Bash of the Deep.",
    "tips": [
      "Corrosive Haze lowers armor and shows the target, even when invisible.",
      "Bash of the Deep stuns on every few hits.",
      "Blink, Crush, then Haze is the main combo.",
      "Ward the river before you smoke so you know who is coming."
    ],
    "avoid": "Blinking in on a group with no follow-up. You will be stuck in their team after Crush ends.",
    "ahead": "Take towers with your team after every won fight, and invade their jungle.",
    "behind": "Defend towers and look for one hero who walks too far forward."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Buy Black King Bar (pros: about 25 minutes) and start fights on their carry.",
    "loop": "Blink in with Black King Bar, Crush the group, and Haze their carry so your team can hit them.",
    "tips": [
      "Black King Bar stops their stuns while you start the fight.",
      "Haze their carry before your team arrives.",
      "Slardar is a good Roshan hero with Haze on Roshan.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Starting a fight before your team is close enough to follow. Crush alone does not kill anyone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and catch heroes who push too far."
  },
  {
    "title": "Late game initiator",
    "goal": "Start every big fight on their carry and lower their armor with Haze, with Aghanim's Scepter (pros: about 35 minutes).",
    "loop": "Blink in with Black King Bar, Crush the group, Haze their carry, and stay in the fight.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Nullifier and Assault Cuirass are common late items.",
      "Haze shows invisible heroes, so use it on them.",
      "Crush the group when they stand together."
    ],
    "avoid": "Starting a fight when their big spells are ready and your team is far.",
    "ahead": "End the game while their heroes are dead, with Haze on the defenders.",
    "behind": "Defend your base and Crush the first group that comes up the ramp."
  }
];

export default timeline;
