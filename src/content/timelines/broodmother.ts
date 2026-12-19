import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spiders in the mid lane",
    "goal": "Win the mid lane with Spawn Spiderlings and Spin Web, and buy Power Treads, the common first boots here.",
    "loop": "Last hit, cast Spawn Spiderlings on the enemy mid or on creeps, and stay on your webs where you are fast.",
    "tips": [
      "Spawn Spiderlings hurts a unit and makes spiders if it dies soon after.",
      "Spin Web makes you faster and lets you move over trees.",
      "Your spiders push the lane and take last hits for you.",
      "Silken Bola slows a hero and makes them miss."
    ],
    "avoid": "Walking off your webs in the early game. Brood is slow and weak without them.",
    "ahead": "Push the mid lane with spiders and gank side lanes through webs in the trees.",
    "behind": "Farm under your tower with spiders and wait for Manta Style, a common item here."
  },
  {
    "title": "Webs and pushes",
    "goal": "Push lanes with spiders, take towers fast, and gank heroes who walk alone.",
    "loop": "Web the lanes, send spiders to push towers, and catch heroes who walk into your webs.",
    "tips": [
      "Spiders push towers while you farm somewhere else.",
      "Webs give you speed and free movement over trees.",
      "Ward their jungle before you gank so you can find a target.",
      "Insatiable Hunger makes you hit harder and heals you."
    ],
    "avoid": "Fighting five heroes at once. Brood wins by pushing and catching one hero at a time.",
    "ahead": "Take towers with spiders after every won fight, and push the next lane before they can defend.",
    "behind": "Farm safe camps near your webs and push far lanes with spiders so they must defend."
  },
  {
    "title": "Manta and Black King Bar",
    "goal": "Buy Manta Style and Black King Bar, common items here, and push their towers with your spiders.",
    "loop": "Push lanes with spiders, join fights on your webs, and Black King Bar when they stun you.",
    "tips": [
      "Black King Bar stops their stuns while you hit.",
      "Manta Style removes many debuffs, such as slows and silences.",
      "Ward around Roshan before your team goes there.",
      "Fight on your webs where you are fast."
    ],
    "avoid": "Being caught away from your webs. You are slow and easy to stun there.",
    "ahead": "Take Roshan after a won fight and push high ground with spiders.",
    "behind": "Fight only near your towers and webs, and push far lanes with spiders."
  },
  {
    "title": "End the game early",
    "goal": "End the game early with spider pushes, and buy Bloodthorn or Butterfly, common items here.",
    "loop": "Push every lane with spiders, take buildings, and fight only when your team is close.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Brood is strongest before their late carries are done.",
      "Push lanes with spiders before every fight.",
      "Webs near their base help you push and escape."
    ],
    "avoid": "Waiting too long to end. Their late carries kill spiders easily and push you back.",
    "ahead": "End the game while their heroes are dead, with spiders on every building.",
    "behind": "Defend your base with spiders and push far lanes so they must split up."
  }
];

export default timeline;
