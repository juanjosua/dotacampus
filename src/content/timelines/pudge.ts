import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Meat Hook and Rot",
    "goal": "Hook heroes into your lane, protect your carry, and roam with Meat Hook.",
    "loop": "Meat Hook a hero who stands without creeps in front, then Rot to slow them. Meat Shield blocks damage while you fight.",
    "tips": [
      "Tranquil Boots (pros: about 6 minutes).",
      "Hook from fog so they do not see you coming.",
      "Dismember at level 6 holds and hurts a hero."
    ],
    "avoid": "Hooking through creeps. The hook stops at the first unit it hits.",
    "ahead": "Roam to mid and hook the enemy mid toward your tower.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Blink Dagger and catches",
    "goal": "Blink Dagger (pros: about 20 minutes) to reach heroes the hook cannot.",
    "loop": "Hide in fog near a lane, hook or blink onto a lone hero, Dismember them, and Rot while your team hits.",
    "tips": [
      "Dismember a hero your team can kill.",
      "Hook your own ally to save them from a fight.",
      "Ward the enemy jungle to see who walks alone."
    ],
    "avoid": "Blinking in alone. Dismember holds one hero; the other four hit you.",
    "ahead": "Keep ganking side lanes and take towers after each kill.",
    "behind": "Defend towers and hook the hero who dives."
  },
  {
    "title": "Team fights",
    "goal": "Aether Lens and Glimmer Cape (pros: about 24-26 minutes) for more range and safety.",
    "loop": "Wait in fog at the side of the fight, hook the hero who stands alone, and Dismember them.",
    "tips": [
      "Force Staff (pros: about 27 minutes) saves an ally.",
      "Rot slows every hero near you.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward. They know Pudge wants to hook them.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and hook the hero who climbs the ramp first."
  },
  {
    "title": "Late game catches",
    "goal": "Aghanim's Scepter (pros: about 31 minutes) for a stronger Dismember.",
    "loop": "Hide near the fight, hook their carry or a support out of place, and Dismember them in your team.",
    "tips": [
      "Keep buyback gold.",
      "A hook on their carry can win the last fight.",
      "Hook from high ground or trees; they see you less."
    ],
    "avoid": "Throwing hooks when the enemy can see you. Wait in fog until they walk into range.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and hook the hero who comes up the ramp alone."
  }
];

export default timeline;
