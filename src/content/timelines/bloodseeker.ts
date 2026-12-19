import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thirst and aggressive lane",
    "goal": "Win the safe lane with Bloodrage and Thirst, and buy Phase Boots (pros: about 6 minutes).",
    "loop": "Last hit, hit the enemy laner with Bloodrage on, and chase them when their health is low.",
    "tips": [
      "Bloodrage makes you attack faster and hit harder, but hurts you a little.",
      "Thirst makes you faster when enemies are low on health.",
      "Blood Rite silences enemies in an area after a delay.",
      "A Wraith Band is common early (pros: about 2 minutes)."
    ],
    "avoid": "Chasing heroes past the river early. Their support can stun you and turn the fight.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Rupture.",
    "behind": "Farm the wave under your tower and wait for Maelstrom before you fight."
  },
  {
    "title": "Maelstrom and ganks",
    "goal": "Finish Maelstrom (pros: about 13 minutes) and Mjollnir (pros: about 19 minutes), and gank low heroes.",
    "loop": "Farm lanes and camps, find a hero with low health, and Rupture them so they cannot run.",
    "tips": [
      "Rupture hurts a hero more the farther they move.",
      "Thirst shows you heroes with low health.",
      "Ward their jungle before you gank so you can find a target.",
      "Blood Rite silences heroes who try to escape."
    ],
    "avoid": "Rupturing a hero who will not move. Rupture is best on heroes who must run.",
    "ahead": "Take towers with your team after every won fight, and keep catching low heroes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk too far."
  },
  {
    "title": "Black King Bar and team fights",
    "goal": "Buy Black King Bar (pros: about 25 minutes) and join fights to kill heroes who run.",
    "loop": "Wait for their stuns, join the fight with Black King Bar, Rupture their key hero, and chase low heroes.",
    "tips": [
      "Black King Bar stops their stuns while you hit.",
      "Rupture their carry so they cannot run.",
      "Ward around Roshan before your team goes there.",
      "Blood Rite silences their group when they stand together."
    ],
    "avoid": "Being the first hero in a fight. Let their stuns land on someone else first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and catch heroes who chase too far."
  },
  {
    "title": "Chase and finish",
    "goal": "Win the late game by chasing and killing heroes, and buy Eye of Skadi or Butterfly, common late items.",
    "loop": "Stay near your team, Rupture their key hero, and chase the ones who try to run.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Shard (pros: about 29 minutes) is a common late item.",
      "Thirst makes you faster when enemies are low.",
      "Rupture hurts heroes who run, so most of them must stop."
    ],
    "avoid": "Being caught alone without Black King Bar ready. Their stuns stop your chase.",
    "ahead": "End the game while their heroes are dead, and chase the ones who buy back.",
    "behind": "Defend your base and catch the first hero who walks up the ramp alone."
  }
];

export default timeline;
