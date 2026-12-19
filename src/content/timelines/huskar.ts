import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Burning Spear mid",
    "goal": "Win the mid lane with Burning Spear and stay at low health without dying.",
    "loop": "Hit the enemy mid with Burning Spear when they come to last hit. Berserker's Blood heals you faster the lower your health is.",
    "tips": [
      "Armlet of Mordiggian is the usual first item.",
      "Inner Fire knocks enemies away and silences them; use it when they jump on you.",
      "Take the rune for haste or double damage before you go for a kill."
    ],
    "avoid": "Going so low that one spell kills you. Watch for supports coming from the river.",
    "ahead": "Kill the enemy mid, then rotate to a side lane while your wave pushes their tower.",
    "behind": "Farm the wave near your tower and wait for Armlet before you fight again."
  },
  {
    "title": "Life Break ganks",
    "goal": "Rotate to side lanes and kill supports with Life Break while you are stronger than them.",
    "loop": "Find a support who walks alone, Life Break onto them, and hit with Burning Spear until they die.",
    "tips": [
      "Life Break takes a share of their current health; full-health heroes lose the most.",
      "Inner Fire stops the hero who comes to help them.",
      "Tell your team before you jump, so they follow you in."
    ],
    "avoid": "Jumping on a hero while their support has a stun ready. You land and get stunned.",
    "ahead": "Take towers after each kill; your burning spears hurt their buildings too.",
    "behind": "Farm safely and only jump on supports who stand alone at the edge of the map."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar, so magic and stuns cannot stop you in the middle of the fight.",
    "loop": "Life Break onto their support, Black King Bar, and keep hitting while Berserker's Blood keeps you alive.",
    "tips": [
      "Huskar is strong at this time; fight often and end the game early.",
      "Inner Fire the whole group when they surround you.",
      "Satanic or Heart of Tarrasque keep you alive in long fights."
    ],
    "avoid": "Waiting for late game. Their carries get stronger than you every minute.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and jump on the heroes who climb the ramp first."
  },
  {
    "title": "End before late",
    "goal": "End the game before their carry has the items to beat you.",
    "loop": "Push with your team, jump on the weakest hero, and keep hitting until they die.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings right after every won fight.",
      "Avoid heroes who stop healing, such as Ancient Apparition."
    ],
    "avoid": "Playing a slow game against strong carries. Huskar is weaker the longer the game goes.",
    "ahead": "End the game now; take the last buildings while their heroes are dead.",
    "behind": "Defend your base and wait for one good fight where you can jump their support."
  }
];

export default timeline;
