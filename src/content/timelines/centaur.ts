import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Double Edge offlane",
    "goal": "Survive the offlane with Retaliate and Double Edge, and buy Helm of the Dominator (pros: about 8 minutes).",
    "loop": "Double Edge the enemy laners when they stand close, hit them when they walk up, and stay near the wave.",
    "tips": [
      "Double Edge hurts enemies and you, more with your strength.",
      "Hoof Stomp stuns every enemy around you.",
      "Retaliate hurts every hero who hits you with an attack.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Using Double Edge when your health is low. It hurts you too.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave for experience, heal up, and wait for Blink Dagger."
  },
  {
    "title": "Blink Dagger and Hoof Stomp",
    "goal": "Buy Blink Dagger (pros: about 19 minutes) and start fights with Hoof Stomp on many heroes.",
    "loop": "Smoke with your team, Blink into their group, Hoof Stomp, then Double Edge the heroes who are stunned.",
    "tips": [
      "Blink and Hoof Stomp stun many heroes at once.",
      "Double Edge after the stun hits them all.",
      "Ward their jungle before you gank so you can find a target.",
      "Stampede lets your whole team run fast."
    ],
    "avoid": "Blinking in before your team is in range. Hoof Stomp ends before they arrive.",
    "ahead": "Take towers with your team after every won fight, and keep starting fights with Blink.",
    "behind": "Defend towers with your team and Stomp the divers under your tower."
  },
  {
    "title": "Leading every fight",
    "goal": "Buy Heart of Tarrasque (pros: about 20 minutes) and start every fight with Blink and Hoof Stomp.",
    "loop": "Wait in the fog, Blink in when they group, Hoof Stomp, and use Stampede to bring your team in or out.",
    "tips": [
      "Stampede makes your whole team run fast through enemy heroes.",
      "Heart of Tarrasque makes Double Edge hit harder.",
      "Ward around Roshan before your team goes there.",
      "Black King Bar and Lotus Orb are common items."
    ],
    "avoid": "Using Stampede to start a fight your team cannot win. It also saves a lost fight.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Stomp the group that walks up."
  },
  {
    "title": "Late game tank",
    "goal": "Tank big fights and start them with Blink and Hoof Stomp, and buy Shiva's Guard or Aghanim's Scepter.",
    "loop": "Stay near your team, Blink in, Hoof Stomp, and Stampede your team out if the fight turns.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Stampede can save your team in a lost fight.",
      "Retaliate hurts their carry while they hit you.",
      "Hoof Stomp their ramp when your team pushes."
    ],
    "avoid": "Dying first before you cast Hoof Stomp. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Stampede to bring your team to their base.",
    "behind": "Defend your base and Stomp the group that walks up the ramp."
  }
];

export default timeline;
