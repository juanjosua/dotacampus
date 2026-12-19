import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thunder Strike lane",
    "goal": "Win the lane with Thunder Strike harass, and buy Boots of Speed (pros: about 7 minutes).",
    "loop": "Thunder Strike the enemy laner who walks up, Glimpse a hero who jumps in, and pull the small camp.",
    "tips": [
      "Thunder Strike hits a hero several times and gives vision of them.",
      "Glimpse sends a hero back to where they were a few seconds ago.",
      "Kinetic Field makes a wall that enemies cannot cross.",
      "Arcane Boots is common here (pros: about 15 minutes)."
    ],
    "avoid": "Using Glimpse on a hero who has not moved. It only works when they moved recently.",
    "ahead": "Rotate to mid at level 6 and gank with Kinetic Field and Static Storm.",
    "behind": "Stay near your tower and Glimpse the hero who dives your carry."
  },
  {
    "title": "Static Storm and fights",
    "goal": "Use Static Storm at level 6 to silence their team in fights, and gank lanes with Kinetic Field.",
    "loop": "Smoke with your team, Kinetic Field a hero in, and Static Storm their group while your team hits them.",
    "tips": [
      "Static Storm silences and hurts enemies inside it.",
      "Kinetic Field traps a hero inside a wall.",
      "Ward their jungle before you gank so you can find a target.",
      "Glimpse pulls back a hero who blinks away."
    ],
    "avoid": "Casting Static Storm where they can walk out. Trap them with Kinetic Field first.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Kinetic Field.",
    "behind": "Defend towers with your team and Static Storm the divers under your tower."
  },
  {
    "title": "Blink Dagger and big fields",
    "goal": "Buy Blink Dagger (pros: about 25 minutes) and trap their whole team with Kinetic Field and Static Storm.",
    "loop": "Blink close to their team, Kinetic Field the group, and Static Storm them while your team kills them.",
    "tips": [
      "Kinetic Field and Static Storm together stop a whole team.",
      "Glimpse pulls back the hero who blinks in.",
      "Ward around Roshan before your team goes there.",
      "Force Staff and Glimmer Cape keep you alive."
    ],
    "avoid": "Blinking in before your team is ready to follow. Your combo does not kill alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Static Storm the group that walks up together."
  },
  {
    "title": "Late game control",
    "goal": "Trap their team with Kinetic Field and silence them with Static Storm in every big fight.",
    "loop": "Stay behind your team, Glimpse their first jumper, and Field and Storm their group when they commit.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter is common late (pros: about 39 minutes).",
      "Static Storm on their ramp stops them from defending.",
      "Glimpse their carry when they jump on your team."
    ],
    "avoid": "Dying first before you cast Static Storm. Stay behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Static Storm ready for their buybacks.",
    "behind": "Defend your base and trap the first group that walks up the ramp."
  }
];

export default timeline;
