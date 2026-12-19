import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Crypt Swarm mid",
    "goal": "Win the mid lane with Crypt Swarm and Spirit Siphon, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, Crypt Swarm the wave when it also hits the enemy mid, and Spirit Siphon them to drain their health.",
    "tips": [
      "Crypt Swarm hurts every enemy in a cone.",
      "Spirit Siphon drains health from a hero while you stay close.",
      "Silence stops a group of enemies from casting spells.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using all your mana on harass. Keep enough for Silence when they gank.",
    "ahead": "Gank a side lane with Silence after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower with Crypt Swarm and wait for Exorcism."
  },
  {
    "title": "Exorcism tower push",
    "goal": "Use Exorcism at level 6 to take towers fast, and buy Blink Dagger (pros: about 18 minutes).",
    "loop": "Group with your team, cast Exorcism near their tower, and push it down while your spirits hit it.",
    "tips": [
      "Exorcism sends spirits that hit enemies and buildings near you.",
      "Your spirits heal you when they come back.",
      "Ward their jungle before you gank so you can find a target.",
      "Silence their team when they try to defend."
    ],
    "avoid": "Casting Exorcism far from their tower. Use it when you can reach a building.",
    "ahead": "Take towers with your team after every won fight, and keep pushing with Exorcism.",
    "behind": "Defend towers with your team and cast Exorcism on the group that dives under your tower."
  },
  {
    "title": "Black King Bar and big pushes",
    "goal": "Buy Kaya and Sange (pros: about 23 minutes) and Black King Bar (pros: about 25 minutes), and push their high ground.",
    "loop": "Push towers with Exorcism, Blink into fights, Black King Bar, and Silence their team.",
    "tips": [
      "Black King Bar keeps you alive while your spirits push.",
      "Silence their team before your team goes in.",
      "Ward around Roshan before your team goes there.",
      "Spirit Siphon keeps you healthy in long fights."
    ],
    "avoid": "Pushing high ground without your team. Exorcism needs your team to win the fight.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, and cast Exorcism when they push into your base."
  },
  {
    "title": "Last pushes",
    "goal": "End the game with Exorcism pushes, and buy Aghanim's Scepter (pros: about 28 minutes) or Shiva's Guard.",
    "loop": "Push lanes with your team, cast Exorcism at their buildings, and Silence their team when they defend.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Shiva's Guard and Wind Waker are common late items.",
      "Exorcism their buildings when their heroes are dead.",
      "Silence their team on the high-ground ramp."
    ],
    "avoid": "Dying first before you cast Exorcism. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Exorcism on their buildings.",
    "behind": "Defend your base and Exorcism the group that walks up the ramp."
  }
];

export default timeline;
