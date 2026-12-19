import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Illusory Orb mid",
    "goal": "Last hit, harass with Illusory Orb, and win the rune fights.",
    "loop": "Throw Illusory Orb through the wave and the enemy mid, then Waning Rift to silence and hurt.",
    "tips": [
      "Bottle and Power Treads (pros: about 2-8 minutes).",
      "Phase Shift dodges spells and attacks; use it to avoid a stun.",
      "Jump to the Orb with Ethereal Jaunt to escape."
    ],
    "avoid": "Using all your mana on the wave and having none for the rune fight.",
    "ahead": "Rotate to a side lane with Waning Rift and Dream Coil.",
    "behind": "Farm the wave and the camps near mid."
  },
  {
    "title": "Witch Blade and Blink Dagger",
    "goal": "Witch Blade (pros: about 14 minutes) and Blink Dagger (about 18).",
    "loop": "Farm lanes, then blink in, Dream Coil the group, and Waning Rift.",
    "tips": [
      "Dream Coil stuns heroes who try to break it.",
      "Phase Shift to dodge the counter attack.",
      "Illusory Orb to escape."
    ],
    "avoid": "Dream Coiling one hero when three are close.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Farm safely and join fights with Dream Coil ready."
  },
  {
    "title": "Fights and Dream Coil",
    "goal": "Aghanim's Shard (pros: about 23 minutes) and Parasma (about 28) for more power.",
    "loop": "Blink in, Dream Coil, Waning Rift, and jump out with Illusory Orb.",
    "tips": [
      "Hide before the fight; they must not see you coming.",
      "Dream Coil the group in narrow places.",
      "Phase Shift a stun aimed at you."
    ],
    "avoid": "Blinking in before your team is ready. Wait until they are close enough to follow you in.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground with Dream Coil on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Linken's Sphere or Octarine Core (pros: about 32-33 minutes).",
    "loop": "Fight with your team, Dream Coil their group, and stay alive with Phase Shift.",
    "tips": [
      "Keep buyback gold.",
      "Aeon Disk (pros: about 33 minutes) saves you when they jump on you first."
    ],
    "avoid": "Getting caught without Phase Shift or Orb ready.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Dream Coil on the ramp."
  }
];

export default timeline;
