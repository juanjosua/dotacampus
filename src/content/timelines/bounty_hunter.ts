import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shuriken Toss and Jinada lane",
    "goal": "Help your lane with Shuriken Toss and Jinada, and buy Tranquil Boots (pros: about 8 minutes).",
    "loop": "Hit the enemy laners with Jinada for extra gold, Shuriken Toss the one who walks up, and pull the small camp.",
    "tips": [
      "Jinada adds damage and steals gold from the hero you hit.",
      "Shuriken Toss stuns a hero and bounces to other Tracked heroes.",
      "Shadow Walk makes you invisible, so you can walk close before you hit.",
      "A Magic Wand is common early (pros: about 11 minutes)."
    ],
    "avoid": "Walking into the enemy lane while invisible when they have sentries or dust.",
    "ahead": "Rotate to mid and gank with Shadow Walk and Shuriken Toss while their mid is low.",
    "behind": "Stay near your tower and steal gold with Jinada when the enemy laner walks up."
  },
  {
    "title": "Track everyone",
    "goal": "Use Track at level 6 on every hero you see, and gank with Shadow Walk.",
    "loop": "Track enemies to give your team gold and vision, then Shadow Walk to a hero who walks alone and stun them.",
    "tips": [
      "Track gives vision of a hero and gold to your team if they die.",
      "Your team moves faster near a Tracked hero.",
      "Ward their jungle before you gank so you can find a target.",
      "Essence Distiller is common here (pros: about 18 minutes)."
    ],
    "avoid": "Using Track only at the start of a fight. Keep it on every enemy you can see.",
    "ahead": "Take towers with your team after every won fight, and keep Tracking every hero.",
    "behind": "Track the heroes who push your towers so your team sees them."
  },
  {
    "title": "Eul's Scepter and fights",
    "goal": "Buy Eul's Scepter of Divinity, a common item here, and keep Track on every hero in fights.",
    "loop": "Track their heroes before the fight, Shuriken Toss to stun them all, and Shadow Walk out when you are in danger.",
    "tips": [
      "Shuriken Toss bounces between all Tracked heroes.",
      "Eul's Scepter saves you or stops an enemy hero.",
      "Ward around Roshan before your team goes there.",
      "Track the heroes who try to run."
    ],
    "avoid": "Standing in front of your team. Bounty Hunter is easy to kill once he is seen.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Track every hero who comes up."
  },
  {
    "title": "Late game vision",
    "goal": "Keep Track on every enemy in the late game and stun their team with Shuriken Toss.",
    "loop": "Track their heroes before fights, Shuriken Toss when they bunch up, and Shadow Walk out when they come for you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Track the hero who tries to hide in the trees.",
      "Shadow Walk lets you wait near a fight until they use their spells.",
      "Vladmir's Offering is a common late item."
    ],
    "avoid": "Being caught alone when they have detection. Shadow Walk will not save you.",
    "ahead": "End the game while their heroes are dead, with Track on every buyback.",
    "behind": "Defend your base and Track every hero who walks up the ramp."
  }
];

export default timeline;
