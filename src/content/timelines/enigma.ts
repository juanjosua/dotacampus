import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Eidolons and jungle farm",
    "goal": "Farm the offlane and jungle with Eidolons, and buy Drum of Endurance (pros: about 7 minutes).",
    "loop": "Send Eidolons to farm creeps and camps, Malefice the enemy hero who walks up, and stay near the wave for experience.",
    "tips": [
      "Demonic Summoning makes Eidolons that farm and split when they hit enough.",
      "Malefice stuns a hero several times over a few seconds.",
      "Midnight Pulse hurts every enemy inside it based on their health.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Fighting the enemy safe lane heroes early. Enigma is weak before Black Hole and Blink Dagger.",
    "ahead": "Farm the enemy jungle with Eidolons while their carry is in lane, and take experience from the wave.",
    "behind": "Farm the jungle near your towers with Eidolons and wait for Blink Dagger before you fight."
  },
  {
    "title": "Blink Dagger and Black Hole",
    "goal": "Buy Blink Dagger (pros: about 14 minutes) and start fights with Black Hole on as many heroes as you can.",
    "loop": "Farm with Eidolons, wait in the fog near their team, then Blink in and Black Hole when three or more heroes stand close.",
    "tips": [
      "Black Hole pulls enemies toward the middle and stuns them while you channel.",
      "Midnight Pulse under Black Hole hurts their whole team.",
      "Ward their jungle before you gank so you can find a target.",
      "Stand where their team cannot see you before you blink."
    ],
    "avoid": "Using Black Hole on one or two heroes when the rest of their team comes. Wait for a big Hole.",
    "ahead": "Take towers with your team after every won fight, and push lanes with Eidolons.",
    "behind": "Farm near your towers with Eidolons and Black Hole them when they dive together."
  },
  {
    "title": "Black King Bar and big Black Holes",
    "goal": "Buy Black King Bar (pros: about 25 minutes) so their stuns cannot stop your Black Hole.",
    "loop": "Hide near the fight, Blink in, turn on Black King Bar, cast Midnight Pulse, and Black Hole their group.",
    "tips": [
      "Black King Bar stops stuns from breaking your channel.",
      "Let their supports use their spells before you blink in.",
      "Ward around Roshan before your team goes there.",
      "Your team should follow with area damage on the Hole."
    ],
    "avoid": "Blinking in before your team is in range. Black Hole only wins if your team hits them inside it.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Black Hole them when they walk up together."
  },
  {
    "title": "Late game Black Hole",
    "goal": "Win the late fights with one big Black Hole, and buy Aghanim's Scepter (pros: about 35 minutes) or Refresher Orb.",
    "loop": "Stay hidden until they group, Blink in with Black King Bar, Black Hole, and let your team kill them inside it.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Black Hole in one fight.",
      "Black Hole their group on their high-ground ramp.",
      "Shiva's Guard and Octarine Core are common late items."
    ],
    "avoid": "Dying first before you cast Black Hole. Stay hidden until they show their saves.",
    "ahead": "End the game while their heroes are dead, with Black Hole ready for their buybacks.",
    "behind": "Defend your base and Black Hole them on the ramp when they walk up together."
  }
];

export default timeline;
