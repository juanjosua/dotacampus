import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thirst and aggressive lane",
    "goal": "Win the lane with Bloodrage and keep your health high with Blood Rite.",
    "loop": "Bloodrage yourself, last hit, and hit the enemy when they come to fight. Killing creeps heals you.",
    "tips": [
      "Blood Rite silences and damages; place it where the enemy stands.",
      "Thirst makes you fast when enemies are low on health.",
      "Pros buy Phase Boots at about 6 minutes."
    ],
    "avoid": "Bloodraging an enemy you cannot beat. It makes them stronger.",
    "ahead": "Rotate to mid with Rupture when you have Thirst vision.",
    "behind": "Farm the jungle near your lane and wait for Maelstrom."
  },
  {
    "title": "Maelstrom and ganks",
    "goal": "Maelstrom (pros: about 13 minutes) for fast farm, then hunt low heroes.",
    "loop": "Farm lanes and camps with Maelstrom. When Thirst shows a low enemy, run to them and Rupture.",
    "tips": [
      "Rupture hurts a hero who moves; make them run.",
      "Mjollnir (about 19 minutes) makes your farm and fights much faster.",
      "Farm near the side lanes where enemies walk alone."
    ],
    "avoid": "Chasing a low hero into the enemy team.",
    "ahead": "Gank side lanes with Rupture and take the towers after.",
    "behind": "Farm safely and join fights near your towers."
  },
  {
    "title": "Black King Bar and team fights",
    "goal": "Black King Bar (pros: about 25 minutes) to hit freely in fights.",
    "loop": "Wait for the fight to start, Rupture their carry or the hero who must run, then hit the lowest heroes.",
    "tips": [
      "Blood Rite the place where enemies must walk through.",
      "Bloodrage heals you when you kill a hero.",
      "Aghanim's Shard gives more Blood Rite damage."
    ],
    "avoid": "Rupturing a hero who can just stand still and hit you.",
    "ahead": "Take Roshan and push high ground with your team.",
    "behind": "Defend towers and look for a Rupture on their carry."
  },
  {
    "title": "Chase and finish",
    "goal": "Manta Style or Skadi (pros: about 26-36 minutes) to stay alive longer.",
    "loop": "Fight with your team, kill low heroes and chase those who run.",
    "tips": [
      "Blink Dagger helps you reach the backline.",
      "Butterfly makes you dodge attacks from carries.",
      "Keep buyback gold."
    ],
    "avoid": "Being first into fights without your team.",
    "ahead": "End the game while they are dead.",
    "behind": "Defend high ground and Rupture the carry who climbs it."
  }
];

export default timeline;
