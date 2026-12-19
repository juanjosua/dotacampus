import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Chaos Bolt kill lane",
    "goal": "Win the safe lane with Chaos Bolt and Chaos Strike, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Last hit, hit the enemy laner when they walk up, and Chaos Bolt them when your support can follow.",
    "tips": [
      "Chaos Bolt stuns a hero for a random time and hurts them.",
      "Reality Rift pulls a hero toward you and lowers their armor.",
      "Chaos Strike gives you random critical hits and heals you.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Chasing heroes past the river early. Their support can stun you and turn the fight.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Reality Rift.",
    "behind": "Farm the wave under your tower and wait for Armlet of Mordiggian."
  },
  {
    "title": "Armlet and illusions",
    "goal": "Buy Armlet of Mordiggian (pros: about 12 minutes) and kill heroes with Phantasm illusions.",
    "loop": "Farm lanes and camps, find a hero who stands alone, Reality Rift, Chaos Bolt, and Phantasm to finish.",
    "tips": [
      "Phantasm makes strong illusions of you that hit hard.",
      "Armlet adds damage and strength when turned on.",
      "Ward their jungle before you gank so you can find a target.",
      "Reality Rift also pulls your illusions to the target."
    ],
    "avoid": "Using Phantasm only to farm. Keep it ready for the next fight or kill.",
    "ahead": "Take towers with your team after every won fight, and push with illusions.",
    "behind": "Farm safe camps near your towers and wait for Black King Bar."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 25 minutes) and win fights with Phantasm illusions on their weakest heroes.",
    "loop": "Wait for their stuns, cast Phantasm, Reality Rift their carry or support, Chaos Bolt them, and let your illusions hit.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Phantasm illusions deal your full damage and hit very hard.",
      "Ward around Roshan before your team goes there.",
      "Chaos Bolt their key hero before your illusions arrive."
    ],
    "avoid": "Fighting heroes with big area damage alone. They kill your illusions fast, so wait for your team.",
    "ahead": "Take Roshan after a won fight and push high ground with your illusions and the Aegis.",
    "behind": "Fight only near your towers and use Phantasm on the heroes who walk up first."
  },
  {
    "title": "Win the long game with your team",
    "goal": "Win the late fights with Eye of Skadi (pros: about 33 minutes) and Bloodthorn (pros: about 35 minutes).",
    "loop": "Stay near your team, wait for their stuns, cast Phantasm, Reality Rift their carry, and burst them with Bloodthorn.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Manta Style and Silver Edge are common late items.",
      "Bloodthorn silences a hero so they cannot save themselves.",
      "Push a side lane with illusions when no fight is ready."
    ],
    "avoid": "Dying first before you cast Phantasm. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Phantasm ready for their buybacks.",
    "behind": "Defend your base and use Phantasm on the group that walks up the ramp."
  }
];

export default timeline;
