import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Impale and Mind Flare lane",
    "goal": "Stun with Impale, set up kills for your lane, and roam early.",
    "loop": "Impale stuns everyone in a line; aim it at a hero behind creeps. Mind Flare hurts heroes with a lot of mana.",
    "tips": [
      "Boots of Speed (pros: about 5 minutes).",
      "Spiked Carapace stuns heroes who hit you or cast on you.",
      "Vendetta at level 6 makes you invisible and your next hit very strong."
    ],
    "avoid": "Throwing Impale from too far and missing. Walk closer first.",
    "ahead": "Walk to mid in Vendetta and kill the enemy mid.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Vendetta ganks",
    "goal": "Tranquil Boots and Essence Distiller (pros: about 12-18 minutes).",
    "loop": "Walk in Vendetta to a hero who stands alone, hit them to break Vendetta, then Impale and Mind Flare them.",
    "tips": [
      "Vendetta makes you fast; use it to reach lanes quickly.",
      "Spiked Carapace stops the stun they throw back at you.",
      "Ward the enemy jungle before you move."
    ],
    "avoid": "Walking near Sentry Wards in Vendetta. They see you and you lose the surprise.",
    "ahead": "Keep ganking side lanes and take towers.",
    "behind": "Defend towers and Impale the hero who dives."
  },
  {
    "title": "Team fights",
    "goal": "Consecrated Wraps (pros: about 26 minutes) to survive longer in fights.",
    "loop": "Hide in Vendetta near the fight, wait for the enemy to group, then Impale the line and Mind Flare their caster.",
    "tips": [
      "Spiked Carapace stops a hero who jumps on you.",
      "Mind Flare hurts most on heroes with big mana pools.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward without Vendetta.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and Impale the group on the narrow ramp."
  },
  {
    "title": "Late game support",
    "goal": "Blink Dagger and Aghanim's Scepter (pros: about 36 minutes) to start fights.",
    "loop": "Hide near the fight, blink into the best line, and Impale as many heroes as you can.",
    "tips": [
      "Keep buyback gold.",
      "Spiked Carapace before their stuns land.",
      "Kill the hero who walks alone to ward."
    ],
    "avoid": "Dying first in a fight. Your Impale matters most at the start of the fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Impale them when they group on the ramp."
  }
];

export default timeline;
