import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Avalanche and Toss mid",
    "goal": "Last hit, win the lane with Avalanche and Toss, and kill the enemy mid at level 3 or 4.",
    "loop": "Toss a hero onto your tower or into your team, then Avalanche them while they land. Tree Grab gives you big hits on creeps and buildings.",
    "tips": [
      "Toss grabs the unit closest to you and throws it at your target; stand next to the enemy you want to throw.",
      "Avalanche hits heroes twice if they land inside it after Toss.",
      "Tree Grab adds splash damage; it helps you last hit and push."
    ],
    "avoid": "Tossing when an ally or a creep stands closer to you than the enemy. You throw the wrong unit.",
    "ahead": "Rotate to side lanes with Toss and Avalanche; they kill most supports.",
    "behind": "Farm the wave and the camps near mid with Tree Grab, and wait for Blink Dagger."
  },
  {
    "title": "Blink Dagger and ganks",
    "goal": "Blink Dagger (pros: about 14 minutes) to start fights and kill heroes fast.",
    "loop": "Blink onto a hero, Avalanche, Toss them to your team, and hit them with Tree Grab.",
    "tips": [
      "Grow makes you hit harder and tougher; it grows with levels.",
      "Tree Throw lets you hit a hero from far.",
      "Gank with your team so they can finish the kill."
    ],
    "avoid": "Blinking onto one hero next to four. Your combo kills one, not five.",
    "ahead": "Keep ganking side lanes and take towers fast with Tree Grab hits.",
    "behind": "Farm safely and save Blink Dagger and Toss for one big gank with your team."
  },
  {
    "title": "Aghanim's Scepter and fights",
    "goal": "Aghanim's Scepter (pros: about 25 minutes) and Black King Bar (about 29).",
    "loop": "Blink into the group, Avalanche, Toss their key hero into your team, and keep hitting.",
    "tips": [
      "Tree Grab hits buildings hard after fights.",
      "Toss a hero onto their own team to stun them all.",
      "Eul's Scepter (pros: about 24 minutes) helps you set up combos."
    ],
    "avoid": "Blinking in before your team. Tiny is a strong starter but needs follow up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Toss heroes who climb the ramp back down."
  },
  {
    "title": "Late game smash",
    "goal": "Heart of Tarrasque or Octarine Core (pros: about 34 minutes) to survive and cast more.",
    "loop": "Walk with your team, Blink onto their key hero, Avalanche and Toss, then hit with Tree Grab.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Push buildings with Tree Grab after every won fight."
    ],
    "avoid": "Getting caught alone without Blink Dagger ready. Tiny needs it to start fights.",
    "ahead": "End the game while their heroes are dead, and hit their buildings with Tree Grab.",
    "behind": "Defend your base and Toss their carry into your team when they walk up."
  }
];

export default timeline;
