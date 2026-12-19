import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Void and the first night",
    "goal": "Take experience in the offlane and kill heroes when the first night comes at 5 minutes.",
    "loop": "Void a hero to slow and hurt them, then hit them. At night you are faster and stronger; play forward then.",
    "tips": [
      "Phase Boots (pros: about 7 minutes).",
      "Midnight Feast heals you from the creeps and heroes you hit.",
      "Crippling Fear silences heroes near you."
    ],
    "avoid": "Fighting hard in the day. You are much weaker until night.",
    "ahead": "Kill the enemy support at night and push the lane.",
    "behind": "Farm the camps near your lane in the day and fight at night."
  },
  {
    "title": "Blink Dagger and night ganks",
    "goal": "Blink Dagger (pros: about 17 minutes) to catch heroes at night.",
    "loop": "Farm in the day, then gank at night: Dark Ascension, blink in, Void, and Crippling Fear.",
    "tips": [
      "Dark Ascension makes it night and lets you fly over trees.",
      "At night the enemy sees less; you see more.",
      "Gank heroes who stand alone."
    ],
    "avoid": "Using Dark Ascension in the day without a target.",
    "ahead": "Keep ganking at night and take towers.",
    "behind": "Farm in the day and fight only at night with your team."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 28 minutes) to fight at night.",
    "loop": "Dark Ascension, blink in, Black King Bar, Void and Crippling Fear their support.",
    "tips": [
      "Aghanim's Scepter (pros: about 29 minutes) gives more power at night.",
      "Fight at night; you are much stronger.",
      "Hit buildings after fights."
    ],
    "avoid": "Starting fights in the day.",
    "ahead": "Take Roshan at night and push.",
    "behind": "Defend high ground and wait for the night."
  },
  {
    "title": "Late game nights",
    "goal": "Harpoon or Nullifier (pros: about 35-37 minutes) to stick to heroes.",
    "loop": "Fight at night, blink in, and kill their support.",
    "tips": [
      "Keep buyback gold.",
      "Use Dark Ascension to start the night when you need it."
    ],
    "avoid": "Fighting in the day without Dark Ascension.",
    "ahead": "End the game at night.",
    "behind": "Defend your base in the day and fight at night."
  }
];

export default timeline;
