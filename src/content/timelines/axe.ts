import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Battle Hunger and Counter Helix",
    "goal": "Bully the offlane with Battle Hunger and Counter Helix, and buy Phase Boots (pros: about 7 minutes).",
    "loop": "Battle Hunger the enemy laner, stand in the wave so Counter Helix hits them, and stay near the wave.",
    "tips": [
      "Battle Hunger hurts and slows a hero until they kill a unit.",
      "Counter Helix spins and hurts everything around you when you are hit.",
      "Berserker's Call forces enemies around you to hit you.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Calling the enemy laners with low health. Both of them will hit you and kill you.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave, Battle Hunger from range, and wait for Blink Dagger."
  },
  {
    "title": "Blink Dagger and the first call",
    "goal": "Buy Blade Mail (pros: about 14 minutes) and Blink Dagger (pros: about 15 minutes), and start fights with Berserker's Call.",
    "loop": "Smoke with your team, Blink into their group, Berserker's Call, Blade Mail, and Culling Blade a hero who is low.",
    "tips": [
      "Culling Blade kills a hero below a certain health, and your team gets faster.",
      "Blade Mail sends damage back to heroes who hit you.",
      "Ward their jungle before you gank so you can find a target.",
      "Call as many heroes as you can at once."
    ],
    "avoid": "Blinking in before your team is close. You die before they arrive.",
    "ahead": "Take towers with your team after every won fight, and keep starting fights with Blink.",
    "behind": "Defend towers with your team and Call the divers under your tower."
  },
  {
    "title": "Black King Bar and big calls",
    "goal": "Buy Aghanim's Shard (pros: about 25 minutes) and Black King Bar (pros: about 27 minutes), and Call their whole group.",
    "loop": "Blink into their group, Berserker's Call, turn on Black King Bar and Blade Mail, and Culling Blade the low heroes.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Blade Mail and Counter Helix punish every hero who hits you.",
      "Ward around Roshan before your team goes there.",
      "Lotus Orb is a common item for this hero."
    ],
    "avoid": "Calling one hero when their team is far. Wait until three or more stand close.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Call the group that walks up together."
  },
  {
    "title": "Late game initiator",
    "goal": "Start every big fight with Blink and Berserker's Call, and buy Heart of Tarrasque or Kaya and Sange, common late items.",
    "loop": "Stay hidden until they group, Blink in, Call them, and Culling Blade the heroes who drop low.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Call their carry so they hit you, not your team.",
      "Culling Blade their support when they are low.",
      "Call them on their high-ground ramp when your team pushes."
    ],
    "avoid": "Dying first before you cast Berserker's Call. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Call ready for their buybacks.",
    "behind": "Defend your base and Call the group that walks up the ramp."
  }
];

export default timeline;
