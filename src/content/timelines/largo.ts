import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lick and stomp offlane",
    "goal": "Take experience, harass with Catchy Lick and Frogstomp, and stay alive in the lane.",
    "loop": "Lick an enemy who comes close to pull them toward you, then Frogstomp them.",
    "tips": [
      "Phase Boots is a common early item (pros: about 6 minutes).",
      "Catchy Lick on an ally removes debuffs.",
      "Croak of Genius makes an ally's spells cheaper."
    ],
    "avoid": "Using Lick on enemies when your ally needs a save. Keep it ready for them.",
    "ahead": "Kill the enemy support with Lick and Frogstomp when your carry can follow.",
    "behind": "Farm the camps near your lane and take experience from the waves you can reach safely."
  },
  {
    "title": "Songs for your team",
    "goal": "Get Amphibian Rhapsody at level 6 and join fights with your team.",
    "loop": "Stand in the middle of your team, Frogstomp the group, and play the right song on the beat.",
    "tips": [
      "Bullbelly Blitz hurts and adds spell damage.",
      "Hotfeet Hustle makes your team move faster.",
      "Island Elixir heals your team over time."
    ],
    "avoid": "Missing the beat. Songs only work when they are played on the beat.",
    "ahead": "Take towers with your team while Bullbelly Blitz makes their spells hit harder.",
    "behind": "Defend towers and keep your team alive with Island Elixir through their push."
  },
  {
    "title": "Kaya and Sange fights",
    "goal": "Kaya and Sange (pros: about 19 minutes) for more mana and health in long fights.",
    "loop": "Walk with your team, Frogstomp the group, Lick a hero back in, and play songs.",
    "tips": [
      "Pick the song your team needs now.",
      "Encore makes your song buffs last longer.",
      "Croak of Genius on your best caster."
    ],
    "avoid": "Standing far from your team. Your songs reach only the allies close to you.",
    "ahead": "Take Roshan with your team, then push high ground with Hotfeet Hustle.",
    "behind": "Defend high ground; Frogstomp on the narrow ramp hits everyone who climbs."
  },
  {
    "title": "Late game songs",
    "goal": "Buy Black King Bar and Aghanim's Scepter (pros: about 31-34 minutes) and keep playing songs.",
    "loop": "Turn on Black King Bar in fights so their stuns cannot stop your songs.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Lick your carry out when they are caught.",
      "Speed song to start or escape a fight."
    ],
    "avoid": "Dying first in a fight. Your songs carry your team, so stay alive until the end.",
    "ahead": "End the game while their heroes are dead, with the speed song to reach the base fast.",
    "behind": "Defend your base and heal your team through their push with Island Elixir."
  }
];

export default timeline;
