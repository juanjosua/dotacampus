import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Burning Spear mid",
    "goal": "Win the mid lane with Burning Spear and stay at low health without dying.",
    "loop": "Hit the enemy mid with Burning Spear when they come to last hit. Berserker's Blood heals you when you are low.",
    "tips": [
      "Armlet of Mordiggian is the usual first item.",
      "Inner Fire knocks enemies away and silences them.",
      "Take the rune for haste or double damage."
    ],
    "avoid": "Going so low that one spell kills you.",
    "ahead": "Kill the enemy mid and rotate to a side lane.",
    "behind": "Farm the wave near your tower."
  },
  {
    "title": "Life Break ganks",
    "goal": "Rotate and kill supports with Life Break.",
    "loop": "Find a lone support, Life Break, then hit with Burning Spear.",
    "tips": [
      "Life Break takes a share of their health; full-health heroes lose more.",
      "Inner Fire stops the hero who comes to help.",
      "Your team should follow you in."
    ],
    "avoid": "Jumping on a hero with stuns ready.",
    "ahead": "Take towers after kills.",
    "behind": "Farm safely and pick off lone heroes."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar so magic and stuns cannot stop you.",
    "loop": "Life Break onto their support, Black King Bar, and keep hitting.",
    "tips": [
      "Huskar is strong now; fight often.",
      "Inner Fire the group.",
      "Satanic or Heart help you stay alive."
    ],
    "avoid": "Waiting for late game.",
    "ahead": "Take Roshan and push.",
    "behind": "Defend high ground and jump on heroes who climb."
  },
  {
    "title": "End before late",
    "goal": "End the game before their carry gets strong.",
    "loop": "Push with your team, jump the weakest hero, and keep hitting.",
    "tips": [
      "Keep buyback.",
      "Push buildings after fights.",
      "Avoid heroes who stop healing."
    ],
    "avoid": "Fighting long games against strong carries.",
    "ahead": "End the game now.",
    "behind": "Defend and look for one good fight."
  }
];

export default timeline;
