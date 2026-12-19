import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lick and stomp offlane",
    "goal": "Take experience, harass with Catchy Lick and Frogstomp, and stay alive.",
    "loop": "Lick an enemy who comes close to pull them toward you, then Frogstomp them.",
    "tips": [
      "Phase Boots (pros: about 6 minutes).",
      "Catchy Lick on an ally removes debuffs.",
      "Croak of Genius makes an ally's spells cheaper."
    ],
    "avoid": "Using Lick on enemies when your ally needs a save.",
    "ahead": "Kill the enemy support with Lick and Frogstomp.",
    "behind": "Farm camps near your lane."
  },
  {
    "title": "Songs for your team",
    "goal": "Amphibian Rhapsody at level 6 and fights with your team.",
    "loop": "Stand in the middle of your team, Frogstomp the group, and play the right song on the beat.",
    "tips": [
      "Bullbelly Blitz hurts and adds spell damage.",
      "Hotfeet Hustle makes your team fast.",
      "Island Elixir heals your team."
    ],
    "avoid": "Missing the beat. Songs only work when played on the beat.",
    "ahead": "Take towers with your team.",
    "behind": "Defend towers and heal with Island Elixir."
  },
  {
    "title": "Kaya and Sange fights",
    "goal": "Kaya and Sange (pros: about 19 minutes).",
    "loop": "Walk with your team, Frogstomp the group, Lick a hero back in, and play songs.",
    "tips": [
      "Pick the song your team needs now.",
      "Encore makes your buffs last longer.",
      "Croak of Genius on your best caster."
    ],
    "avoid": "Standing far from your team; songs reach only nearby allies.",
    "ahead": "Take Roshan and push.",
    "behind": "Defend high ground."
  },
  {
    "title": "Late game songs",
    "goal": "Black King Bar and Aghanim's Scepter (pros: about 31-34 minutes).",
    "loop": "Black King Bar in fights so you can keep playing.",
    "tips": [
      "Keep buyback gold.",
      "Lick your carry out when they are caught.",
      "Speed song to start or escape a fight."
    ],
    "avoid": "Dying first; your songs carry the fight.",
    "ahead": "End the game.",
    "behind": "Defend your base and heal your team."
  }
];

export default timeline;
