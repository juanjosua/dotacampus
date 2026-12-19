import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Glaives in lane",
    "goal": "Harass the enemy laners with Glaives of Wisdom and Arcane Curse, and buy Power Treads, the common first boots here.",
    "loop": "Hit the enemy laner with Glaives of Wisdom when they walk up, Arcane Curse both laners, and pull the small camp.",
    "tips": [
      "Glaives of Wisdom adds damage to your hits based on your intelligence.",
      "Arcane Curse hurts enemies over time and lasts longer when they cast spells.",
      "Last Word silences a hero and hurts them if they cast a spell.",
      "Hand of Midas is a common early item for this hero."
    ],
    "avoid": "Spending all your mana on Glaives early. Keep enough for Last Word when they dive.",
    "ahead": "Rotate to mid once your lane is safe, and gank with Last Word and Arcane Curse.",
    "behind": "Stay near your tower, Last Word the hero who dives your carry, and pull waves."
  },
  {
    "title": "Global Silence fights",
    "goal": "Use Global Silence at level 6 to stop their whole team from casting in a fight.",
    "loop": "Fight with your team, wait for their team to commit, then cast Global Silence so they cannot answer.",
    "tips": [
      "Global Silence silences every enemy hero on the map.",
      "Cast it right before your team uses its spells.",
      "Ward their jungle before you gank so you can find a target.",
      "Force Staff and Glimmer Cape keep you and your allies safe."
    ],
    "avoid": "Casting Global Silence before the fight starts. Wait until both teams are in.",
    "ahead": "Take towers with your team after every won fight, and keep harassing with Glaives.",
    "behind": "Defend towers with your team and Global Silence when they dive under your tower."
  },
  {
    "title": "Save and silence",
    "goal": "Save allies with Force Staff and Glimmer Cape, common items here, and silence their key hero with Last Word.",
    "loop": "Stand behind your team, Last Word their spell user, and Global Silence when the big fight starts.",
    "tips": [
      "Last Word their best spell user before the fight.",
      "Glaives of Wisdom hits harder as your intelligence grows.",
      "Ward around Roshan before your team goes there.",
      "Solar Crest helps your carry win fights."
    ],
    "avoid": "Standing in front of your team. Silencer is easy to kill when caught.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Global Silence the group that walks up."
  },
  {
    "title": "Late game silence",
    "goal": "Stop their team from casting in every big fight, and buy Refresher Orb or Aghanim's Scepter, common late items.",
    "loop": "Stay behind your team, Last Word their jumper, and Global Silence when their team commits.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Global Silence in one fight.",
      "Hit their supports with Glaives in long fights.",
      "Hurricane Pike pushes jumpers away from you."
    ],
    "avoid": "Dying first before you cast Global Silence. Stay behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Global Silence ready for their buybacks.",
    "behind": "Defend your base and Global Silence when they walk up the ramp."
  }
];

export default timeline;
