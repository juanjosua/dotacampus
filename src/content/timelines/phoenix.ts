import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fire Spirits and Icarus Dive lane",
    "goal": "Harass with Fire Spirits, keep your carry safe, and catch heroes with Icarus Dive.",
    "loop": "Throw Fire Spirits at the enemy heroes to burn them and slow their attacks. Icarus Dive through a hero to slow and hurt them, then dive back.",
    "tips": [
      "Tranquil Boots (pros: about 9 minutes).",
      "Icarus Dive costs your own health; check it before you dive.",
      "Sun Ray at level 6 burns enemies and heals allies in a line."
    ],
    "avoid": "Diving in with low health. Icarus Dive and Sun Ray cost your own health.",
    "ahead": "Walk to mid and catch the enemy mid with Icarus Dive.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Supernova and fights",
    "goal": "Consecrated Wraps (pros: about 20 minutes) and Solar Crest (about 22).",
    "loop": "Dive into the group, throw Fire Spirits, then Supernova; enemies must hit the sun to break it.",
    "tips": [
      "Supernova stuns everyone near it when it ends and brings you back to full health.",
      "Sun Ray can heal your team in a fight.",
      "Fire Spirits slow the attacks of the enemy carry."
    ],
    "avoid": "Using Supernova where the enemy carry can break it fast.",
    "ahead": "Take towers with your team; Supernova next to a tower is hard to break.",
    "behind": "Defend towers with Supernova in the middle of the attackers."
  },
  {
    "title": "Team fights",
    "goal": "Shiva's Guard (pros: about 33 minutes) for more fighting power.",
    "loop": "Dive into the group, Supernova next to as many enemies as you can, then Sun Ray to heal and burn when you come back.",
    "tips": [
      "Ward around Roshan before your team starts it.",
      "Supernova near enemies so the stun hits them.",
      "Sun Ray heals allies who stand in the beam."
    ],
    "avoid": "Diving in alone. Your Supernova is strong only when your team fights with you.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and Supernova on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Refresher Orb (pros: about 38 minutes) for a second Supernova.",
    "loop": "Walk with your team, dive in when the fight starts, and Supernova their group.",
    "tips": [
      "Keep buyback gold.",
      "Aeon Disk (pros: about 43 minutes) saves you when they jump on you first.",
      "Late carries break Supernova fast; place it where they are not."
    ],
    "avoid": "Casting Supernova next to their carry, who breaks it in seconds.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Supernova them when they group on the ramp."
  }
];

export default timeline;
