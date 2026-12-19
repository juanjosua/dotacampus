import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Boar and Wild Axes offlane",
    "goal": "Bully the offlane with Wild Axes and your Boar, and buy Arcane Boots (pros: about 7 minutes).",
    "loop": "Send the Boar at the enemy laners, Wild Axes them through the wave, and stay near the wave for experience.",
    "tips": [
      "Wild Axes throws two axes that hurt enemies and make them take more damage.",
      "Call of the Wild makes a Boar that slows, and a Hawk that gives vision.",
      "Inner Beast gives your team more attack speed.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Sending your Hawk where their wards can see it. Keep it alive for vision on their moves.",
    "ahead": "Push their T1 with your support and Boar, and take their jungle camps with Wild Axes.",
    "behind": "Stay near the wave for experience, harass with Wild Axes, and wait for Aghanim's Scepter."
  },
  {
    "title": "Aghanim's Scepter and pushes",
    "goal": "Buy Aghanim's Scepter (pros: about 15 minutes) and push towers with your summons.",
    "loop": "Push lanes with your Boar and team, find heroes with your Hawk, and Primal Roar the one they need most.",
    "tips": [
      "Primal Roar stuns a hero and pushes enemies near them away.",
      "Your Boar and Hawk help push towers fast.",
      "Ward their jungle before you gank so you can find a target.",
      "Hawks give vision of where they hide."
    ],
    "avoid": "Pushing far lanes alone without vision. Beastmaster has no escape spell when they come.",
    "ahead": "Take towers with your team after every won fight, and push the next lane with summons.",
    "behind": "Defend towers with your team and Roar the first hero who dives."
  },
  {
    "title": "Blink Dagger and Roar",
    "goal": "Buy Blink Dagger (pros: about 23 minutes) and Black King Bar (pros: about 25 minutes), and Roar their key hero.",
    "loop": "Blink in, Primal Roar their carry, Black King Bar, and Wild Axes their group while your summons hit.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Primal Roar their carry before they use Black King Bar.",
      "Ward around Roshan before your team goes there.",
      "Inner Beast helps your carry kill faster."
    ],
    "avoid": "Blinking in before your team is in range. Roar holds one hero only for a moment.",
    "ahead": "Take Roshan after a won fight and push high ground with your summons.",
    "behind": "Fight only near your towers and Roar the first hero who walks up."
  },
  {
    "title": "Late game pick off",
    "goal": "Pick off their key hero with Primal Roar in every big fight, and buy Assault Cuirass (pros: about 30 minutes).",
    "loop": "Stay near your team, Blink in when they group, Roar their carry, and Wild Axes the rest.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Primal Roar in one fight.",
      "Pipe of Insight protects your team from magic damage.",
      "Your Hawk can keep vision near their base."
    ],
    "avoid": "Dying first before you cast Primal Roar. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Roar ready for their buybacks.",
    "behind": "Defend your base and Roar the first hero who walks up the ramp."
  }
];

export default timeline;
