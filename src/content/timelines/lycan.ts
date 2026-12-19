import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Wolves in the offlane",
    "goal": "Take experience, push the lane with your wolves, and farm the nearby camps.",
    "loop": "Summon Wolves and send them to the wave or a camp while you last hit. Howl lowers enemy armor and attack before a trade.",
    "tips": [
      "Power Treads (pros: about 8 minutes) and Helm of the Dominator (about 9) give you another unit to push with.",
      "Feral Impulse gives your wolves and you more damage and regen.",
      "Wolves give vision; leave one in the river to watch for ganks."
    ],
    "avoid": "Fighting the enemy core alone at their tower. Your wolves die and you are left alone.",
    "ahead": "Push the tower with wolves and the Helm creep; Lycan takes buildings fast.",
    "behind": "Farm the camps with wolves and push the wave when it is safe."
  },
  {
    "title": "Push lanes and take towers",
    "goal": "Drum of Endurance and Echo Sabre (pros: about 10-17 minutes) to push and fight.",
    "loop": "Send wolves to one lane, push another yourself, and Shapeshift to run between lanes and fights.",
    "tips": [
      "Shapeshift makes you very fast and gives critical hits.",
      "Pushing two lanes at once forces the enemy to split up.",
      "Leave when you see four enemies coming; Shapeshift gets you out."
    ],
    "avoid": "Pushing deep with no vision. They can smoke and catch you.",
    "ahead": "Take every tower you can while the enemy fights elsewhere.",
    "behind": "Push the safe lanes with wolves and do not fight five heroes."
  },
  {
    "title": "Harpoon and Assault Cuirass",
    "goal": "Harpoon and Assault Cuirass (pros: about 25-27 minutes) to fight and push harder.",
    "loop": "Shapeshift into a fight, Harpoon onto a hero who runs, and kill them with your wolves.",
    "tips": [
      "Assault Cuirass gives armor and attack speed to your units.",
      "Take Roshan with your wolves; you kill it fast.",
      "Howl before your team runs in."
    ],
    "avoid": "Fighting where the enemy has many area spells; your wolves die fast.",
    "ahead": "Take Roshan and push high ground with your units.",
    "behind": "Split push lanes with wolves and come back only for fights."
  },
  {
    "title": "Late game pusher",
    "goal": "Black King Bar (pros: about 33 minutes) so you can stay in fights.",
    "loop": "Push with your team, Howl before fights, and Shapeshift onto their weakest hero.",
    "tips": [
      "Keep buyback gold.",
      "Push buildings with wolves after every fight."
    ],
    "avoid": "Waiting for the late game. Lycan is strongest when he takes towers early.",
    "ahead": "End the game while their heroes are dead; your units take buildings fast.",
    "behind": "Split push two lanes and make them choose which one to defend."
  }
];

export default timeline;
