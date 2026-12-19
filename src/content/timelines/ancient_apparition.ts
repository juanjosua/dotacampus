import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Chilling Touch and Cold Feet lane",
    "goal": "Harass the enemy laners with Chilling Touch and Cold Feet, and buy Boots of Speed (pros: about 8 minutes).",
    "loop": "Chilling Touch the enemy laner who walks up, Cold Feet them when they must stand still, and pull the small camp.",
    "tips": [
      "Chilling Touch adds damage to your hits from long range.",
      "Cold Feet stuns a hero if they do not walk away from it.",
      "Ice Vortex slows enemies and makes them take more magic damage.",
      "A Magic Wand is common early (pros: about 11 minutes)."
    ],
    "avoid": "Standing too far forward. Ancient Apparition is slow and fragile, and dies to any gank.",
    "ahead": "Rotate to mid at level 6 and gank with Ice Blast and Cold Feet.",
    "behind": "Stay near your tower, harass from range with Chilling Touch, and pull waves."
  },
  {
    "title": "Ice Blast and fights",
    "goal": "Use Ice Blast at level 6 to stop their healing and kill heroes who are low.",
    "loop": "Fight with your team, Ice Vortex their group, and Ice Blast when their heroes are low.",
    "tips": [
      "Ice Blast stops healing and kills heroes who drop below a small part of their health.",
      "You can cast Ice Blast from very far away.",
      "Ward their jungle before you gank so you can find a target.",
      "Ice Vortex makes your team's spells hit harder."
    ],
    "avoid": "Casting Ice Blast too early. Wait until their heroes are low so the shatter kills them.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Ice Blast.",
    "behind": "Defend towers with your team and Ice Blast the divers when they are low."
  },
  {
    "title": "Glimmer Cape and safe casting",
    "goal": "Buy Glimmer Cape or Force Staff, common items here, and cast your spells from far away in every fight.",
    "loop": "Stand far behind your team, Ice Vortex their group, and Ice Blast when their heroes drop low.",
    "tips": [
      "Glimmer Cape keeps you hidden from their jumpers.",
      "Ice Blast is strong against heroes who heal a lot.",
      "Ward around Roshan before your team goes there.",
      "Cold Feet the hero who jumps on you, then walk away."
    ],
    "avoid": "Standing in front of your team. Ancient Apparition is slow and easy to kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Ice Blast the heroes who push too deep."
  },
  {
    "title": "Late game support",
    "goal": "Stop their healing with Ice Blast in every big fight, and buy Blink Dagger or Solar Crest, common late items.",
    "loop": "Stand far behind your team, Ice Vortex their group, and Ice Blast as soon as their heroes are low.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Ice Blast stops heals from items and spells.",
      "Cast Ice Blast from the fog so they do not see it coming.",
      "Cold Feet the hero who jumps on you."
    ],
    "avoid": "Dying first before you cast Ice Blast. You can cast it from far away, so stay back.",
    "ahead": "End the game while their heroes are dead, with Ice Blast ready for their buybacks.",
    "behind": "Defend your base and Ice Blast the heroes who push up your ramp."
  }
];

export default timeline;
