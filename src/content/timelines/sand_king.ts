import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Burrowstrike mid",
    "goal": "Win the mid lane with Sand Storm and Burrowstrike, and buy Phase Boots (pros: about 7 minutes).",
    "loop": "Last hit, Burrowstrike the enemy mid when they walk up, and Sand Storm the wave to push it fast.",
    "tips": [
      "Burrowstrike stuns every enemy in a line and moves you to the end.",
      "Sand Storm hurts enemies around you and hides you.",
      "Caustic Finale makes creeps explode when they die.",
      "A Bottle is common early (pros: about 2 minutes)."
    ],
    "avoid": "Using Burrowstrike to farm. It is your escape and your stun, and you need it for ganks.",
    "ahead": "Gank a side lane with Burrowstrike after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower with Sand Storm and wait for Aghanim's Scepter."
  },
  {
    "title": "Aghanim's Scepter and Epicenter",
    "goal": "Buy Aghanim's Scepter (pros: about 16 minutes) and start fights with Epicenter.",
    "loop": "Smoke with your team, channel Epicenter in the fog, then Burrowstrike into their team.",
    "tips": [
      "Epicenter sends pulses that hurt and slow enemies around you.",
      "Channel Epicenter in the fog before you jump in.",
      "Ward their jungle before you gank so you can find a target.",
      "Sand Storm keeps you hidden while Epicenter pulses."
    ],
    "avoid": "Channelling Epicenter where they can see you. They will stun you and stop it.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Burrowstrike.",
    "behind": "Defend towers with your team and Epicenter the divers under your tower."
  },
  {
    "title": "Blink Dagger and big fights",
    "goal": "Buy Blink Dagger (pros: about 23 minutes) and Black King Bar (pros: about 26 minutes), and start fights with Epicenter.",
    "loop": "Channel Epicenter in the fog, Blink into their team, and Burrowstrike to stun them all.",
    "tips": [
      "Black King Bar stops their stuns while Epicenter pulses.",
      "Burrowstrike and Blink together reach their whole team.",
      "Ward around Roshan before your team goes there.",
      "Sand Storm their group after you land."
    ],
    "avoid": "Blinking in before your team is in range. Epicenter needs your team to follow up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Epicenter the group that walks up."
  },
  {
    "title": "Late game control",
    "goal": "Start every big fight with Epicenter and Burrowstrike, and buy Shiva's Guard or Octarine Core, common late items.",
    "loop": "Stay hidden near the fight, channel Epicenter, Blink in, and Burrowstrike their group.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Epicenter their high-ground ramp when your team pushes.",
      "Burrowstrike out if the fight goes bad.",
      "Heart of Tarrasque keeps you alive in long fights."
    ],
    "avoid": "Dying first before Epicenter pulses. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Epicenter ready for their buybacks.",
    "behind": "Defend your base and Epicenter the group that walks up the ramp."
  }
];

export default timeline;
