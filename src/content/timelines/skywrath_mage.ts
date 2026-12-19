import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arcane Bolt harass",
    "goal": "Harass the enemy laners with Arcane Bolt and Concussive Shot, and keep them from farming.",
    "loop": "Arcane Bolt the enemy laners whenever they walk up for a creep, and Concussive Shot the one who tries to chase your carry.",
    "tips": [
      "Arcane Bolt is cheap and has a short cooldown, so use it often.",
      "Concussive Shot hits the nearest enemy hero and slows them.",
      "Ancient Seal silences a hero and makes them take more magic damage.",
      "Arcane Boots are a common first item for mana."
    ],
    "avoid": "Standing too close to the enemy laners. Skywrath has very low health and dies to one stun and some hits.",
    "ahead": "Rotate to mid at level 6 and kill their mid with Seal, Bolt and Mystic Flare.",
    "behind": "Stay near your tower, harass from max range, and save Seal for the hero who dives your carry."
  },
  {
    "title": "Mystic Flare ganks",
    "goal": "Gank with Ancient Seal and Mystic Flare, and buy Rod of Atos, a common item to hold targets in place.",
    "loop": "Smoke into a lane, Atos the hero, Seal them, then cast Mystic Flare on them while they cannot move.",
    "tips": [
      "Mystic Flare does much more damage when only one hero stands in it.",
      "Rod of Atos roots the target so Flare hits fully.",
      "Ward the jungle before you gank so you know who is around.",
      "Seal first so they cannot escape with spells."
    ],
    "avoid": "Casting Mystic Flare on heroes who can walk out. Hold them in place first.",
    "ahead": "Take towers with your team after every won fight, and keep harassing their supports so they cannot ward.",
    "behind": "Defend towers with your team and Seal the hero who dives first, so they cannot use spells."
  },
  {
    "title": "Burst from range",
    "goal": "Burst one hero in every fight from range, with Blink Dagger or Force Staff to stay safe.",
    "loop": "Stand behind your team, Seal their weakest hero, Bolt and Concussive Shot them, and Flare when they are stuck.",
    "tips": [
      "Force Staff moves you away when they jump on you.",
      "Seal the hero their team needs most.",
      "Glimmer Cape helps you survive their jumps.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Standing in front of your team. You are the first hero they kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where your burst catches heroes who push too far."
  },
  {
    "title": "Late game burst",
    "goal": "Stay alive and burst one key hero in every big fight with Seal, Bolt and Flare.",
    "loop": "Hide behind your team, wait for their jumps, then Seal and burst the hero who jumped in.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse and Aghanim's Scepter are common late items.",
      "Seal their carry when their Black King Bar has ended.",
      "Flare is strongest on a single held hero."
    ],
    "avoid": "Being the first hero they see in a fight. Stay hidden until they commit.",
    "ahead": "End the game while their heroes are dead, with Seal on the first defender.",
    "behind": "Defend your base and burst the first hero who comes up the ramp."
  }
];

export default timeline;
