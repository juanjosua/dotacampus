import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Creeps and pulls",
    "goal": "Take neutral creeps with Holy Persuasion, help your lane, and pull camps for your carry.",
    "loop": "Persuade a strong neutral creep, use its skills on the enemy laners, and pull the small camp to fix the lane.",
    "tips": [
      "Holy Persuasion takes control of a creep and makes it stronger.",
      "Penitence slows a hero and makes your team hit them harder.",
      "Divine Favor heals your allies over time.",
      "A Magic Wand is common early (pros: about 10 minutes)."
    ],
    "avoid": "Taking weak creeps. Pick creeps with stuns, slows, or auras that help your team fight.",
    "ahead": "Rotate to other lanes with your creeps and gank heroes who stand alone.",
    "behind": "Stay near your tower, pull waves, and heal your carry with Divine Favor."
  },
  {
    "title": "Creep army push",
    "goal": "Push towers with your creep army and gank lanes, and buy Solar Crest (pros: about 23 minutes).",
    "loop": "Send creeps to push lanes, gank with Penitence, and heal your team with Divine Favor.",
    "tips": [
      "Creeps push towers while your team farms.",
      "Penitence their carry so your team can catch them.",
      "Ward their jungle before you gank so you can find a target.",
      "Replace creeps that die with new ones."
    ],
    "avoid": "Fighting five heroes with only creeps. Your creeps die fast without your team.",
    "ahead": "Take towers with your creeps and team after every won fight, and send creeps to far lanes.",
    "behind": "Defend towers with your team, keep your creeps alive, and heal allies with Divine Favor."
  },
  {
    "title": "Heals and auras",
    "goal": "Buy Guardian Greaves (pros: about 28 minutes) and Vladmir's Offering (pros: about 32 minutes), and keep your team alive.",
    "loop": "Stand behind your team, heal them with Divine Favor, and save the ally they focus with Hand of God.",
    "tips": [
      "Hand of God heals every ally on the map.",
      "Guardian Greaves heals your team and removes debuffs from you.",
      "Ward around Roshan before your team goes there.",
      "Pipe of Insight blocks magic damage for your team."
    ],
    "avoid": "Standing in front of your team. Chen is easy to kill, and your team needs Hand of God.",
    "ahead": "Take Roshan after a won fight and push high ground with your creeps.",
    "behind": "Fight only near your towers and heal your team with Hand of God."
  },
  {
    "title": "Late game support",
    "goal": "Keep your team alive with Hand of God and auras in every big fight, and buy Pipe of Insight (pros: about 33 minutes).",
    "loop": "Stay behind your team, heal them with Divine Favor, and Hand of God when the fight turns.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Hand of God can save your whole team in one cast.",
      "Penitence their carry when they jump on your team.",
      "Your creeps can still push far lanes late."
    ],
    "avoid": "Dying first before you cast Hand of God. Stay behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Hand of God ready for the next fight.",
    "behind": "Defend your base and heal your team with Hand of God when they push."
  }
];

export default timeline;
