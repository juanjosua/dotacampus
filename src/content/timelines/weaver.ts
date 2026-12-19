import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Geminate Attack lane",
    "goal": "Farm the safe lane with Geminate Attack, harass the enemy laner, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, hit the enemy laner when Geminate Attack is ready, and Shukuchi away from ganks.",
    "tips": [
      "Geminate Attack sends a second attack for free.",
      "Shukuchi makes you invisible and fast, and hurts enemies you pass.",
      "The Swarm puts bugs on enemies that hit them and lower their armor.",
      "A Falcon Blade is common early (pros: about 6 minutes)."
    ],
    "avoid": "Using Shukuchi to farm. It is your escape, and you need it ready for every gank.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Shukuchi.",
    "behind": "Farm the wave under your tower and keep Shukuchi ready to escape every gank."
  },
  {
    "title": "Desolator and ganks",
    "goal": "Finish Desolator (pros: about 17 minutes) and Dragon Lance (pros: about 20 minutes), and gank lanes.",
    "loop": "Farm, Shukuchi into a lane, Swarm the target, and kill them with Desolator hits.",
    "tips": [
      "Desolator lowers armor, so your hits hurt more.",
      "Time Lapse sends you back a few seconds and heals the damage you took.",
      "Ward their jungle before you gank so you can find a target.",
      "The Swarm gives vision of the heroes it hits."
    ],
    "avoid": "Using Time Lapse too early. It is your second life in fights.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Shukuchi.",
    "behind": "Farm safe camps near your towers and catch heroes who walk too far."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 28 minutes) and hit their carry in every fight.",
    "loop": "Wait for their stuns, Shukuchi into the fight, Black King Bar, and keep hitting their key hero.",
    "tips": [
      "Black King Bar stops their stuns while you hit.",
      "Time Lapse saves you when the fight goes bad.",
      "Ward around Roshan before your team goes there.",
      "Swarm their team to lower their armor."
    ],
    "avoid": "Being the first hero in a fight. Let their stuns land on someone else first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and catch heroes who chase too far."
  },
  {
    "title": "Late game damage",
    "goal": "Win the late game with Satanic, Mjollnir or Moon Shard, common late items, and hit their key heroes.",
    "loop": "Stay near your team, hit their key hero, and Time Lapse when you are in danger.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Time Lapse is your second life in the late game.",
      "Swarm their team before fights to lower their armor.",
      "Use Shukuchi to reach their supports at the back of the fight."
    ],
    "avoid": "Being caught alone without Time Lapse ready. It is the only thing that saves you late.",
    "ahead": "End the game while their heroes are dead, with Shukuchi to reach the ones who buy back.",
    "behind": "Defend your base and catch the first hero who walks up the ramp alone."
  }
];

export default timeline;
