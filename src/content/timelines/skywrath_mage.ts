import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arcane Bolt harass",
    "goal": "Harass with Arcane Bolt and Concussive Shot and keep your carry safe.",
    "loop": "Arcane Bolt the enemy laner when they last hit, and Concussive Shot them when they chase.",
    "tips": [
      "Arcane Boots are the most common first boots.",
      "Arcane Bolt hurts more with intelligence.",
      "Concussive Shot hits the nearest hero."
    ],
    "avoid": "Walking forward alone. You have very little health.",
    "ahead": "Rotate to mid and burst the enemy mid with your mid.",
    "behind": "Stay near your tower and harass from behind your creeps."
  },
  {
    "title": "Mystic Flare kills",
    "goal": "Mystic Flare at level 6 and Rod of Atos to root heroes for it.",
    "loop": "Find a hero who stands alone, Ancient Seal, root, Mystic Flare, and Bolt.",
    "tips": [
      "Mystic Flare is strongest on one hero.",
      "Ancient Seal makes them take more magic damage.",
      "Rod of Atos stops them from walking out."
    ],
    "avoid": "Casting Mystic Flare on a hero who can walk out of it.",
    "ahead": "Take towers with your team after every kill.",
    "behind": "Defend towers and Seal the hero who dives."
  },
  {
    "title": "Blink Dagger burst",
    "goal": "Blink Dagger and Kaya are common items to burst heroes.",
    "loop": "Blink close to a hero, Seal, root, Flare, and leave.",
    "tips": [
      "Force Staff and Glimmer Cape save you.",
      "Seal their main caster.",
      "Stand behind your team."
    ],
    "avoid": "Blinking in before their stuns are used. You have little health and die first.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and Flare heroes on the ramp."
  },
  {
    "title": "Late game burst",
    "goal": "Scythe of Vyse and Aghanim's Scepter are common late items.",
    "loop": "Burst one hero in every fight with your full combo.",
    "tips": [
      "Keep buyback gold if you can.",
      "Ward before fights.",
      "Hex their carry."
    ],
    "avoid": "Dying first before you cast your combo. Stay hidden until they show.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and burst heroes on the ramp."
  }
];

export default timeline;
