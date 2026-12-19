import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Ice Shards and Snowball roams",
    "goal": "Help your lane win, then roam with Snowball and Ice Shards.",
    "loop": "Ice Shards blocks a hero's path; Snowball rolls you and your allies into a hero and stuns them.",
    "tips": [
      "Tranquil Boots (pros: about 9 minutes).",
      "Snowball can carry allies with you; pick them up before you roll.",
      "Walrus PUNCH! at level 6 throws a hero into the air with a big hit."
    ],
    "avoid": "Throwing Ice Shards in a way that blocks your own team.",
    "ahead": "Roam to mid with Snowball and kill the enemy mid.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Blink Dagger and ganks",
    "goal": "Blink Dagger (pros: about 20 minutes) to start fights.",
    "loop": "Blink behind a hero, Ice Shards in front of them to block the way, and Snowball your team into them; finish with Walrus PUNCH!.",
    "tips": [
      "Tag Team makes your team's hits slow and hurt more.",
      "Snowball a hero who runs; it rolls after them.",
      "Ward the enemy jungle so you know who is alone."
    ],
    "avoid": "Blinking in alone. Tusk sets up kills; he needs his team to finish them.",
    "ahead": "Keep ganking side lanes and take the tower after each kill.",
    "behind": "Defend towers and trap the hero who dives with Ice Shards."
  },
  {
    "title": "Team fights and Ice Shards",
    "goal": "Wards around the map and Ice Shards on the enemy's escape path.",
    "loop": "Snowball into the group with your team, then Ice Shards behind them so they cannot run back.",
    "tips": [
      "Ward around Roshan before your team starts it.",
      "Walrus PUNCH! the hero who tries to run; they fly up and land slowed.",
      "Tag Team the hero your carry is hitting."
    ],
    "avoid": "Walking into fog alone to ward. You are your team's starter; die late, not first.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and Ice Shards the ramp to split the heroes who climb."
  },
  {
    "title": "Late game support",
    "goal": "Force Staff (pros: about 47 minutes) to save allies.",
    "loop": "Snowball into fights with an ally, block their escape with Ice Shards, and Tag Team the hero your team attacks.",
    "tips": [
      "Keep buyback gold.",
      "Snowball an ally out of danger; you can roll toward your own base.",
      "Ice Shards can block a narrow path behind a running hero."
    ],
    "avoid": "Using Ice Shards where it blocks your own carry from reaching the fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and block the ramp with Ice Shards to split their team."
  }
];

export default timeline;
