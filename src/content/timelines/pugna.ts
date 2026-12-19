import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Nether Blast lane",
    "goal": "Harass with Nether Blast and keep your carry safe.",
    "loop": "Nether Blast enemies near the wave, and Decrepify an ally who is being hit.",
    "tips": [
      "Arcane Boots are the most common first item.",
      "Nether Blast hurts buildings too.",
      "Life Drain heals allies."
    ],
    "avoid": "Using Decrepify on an ally when the enemy has magic damage.",
    "ahead": "Push the tower with Nether Blast while your carry farms the wave.",
    "behind": "Stay near your tower, pull waves, and Decrepify your carry when they are hit."
  },
  {
    "title": "Take towers early",
    "goal": "Glimmer Cape and Aether Lens are common items.",
    "loop": "Push towers with Nether Blast and your team, and drop Nether Ward before fights.",
    "tips": [
      "Nether Ward hurts every spell cast near it.",
      "Decrepify stops physical hits.",
      "Take towers while they are away."
    ],
    "avoid": "Standing in front of your team. You die fast.",
    "ahead": "Take towers with your team; Nether Blast hurts buildings a lot.",
    "behind": "Defend towers and place Nether Ward on the path they take to dive."
  },
  {
    "title": "Nether Ward fights",
    "goal": "Force Staff and Blink Dagger are common items.",
    "loop": "Drop Nether Ward where they will cast, Decrepify the ally they jump on, and Life Drain the hero who stays.",
    "tips": [
      "Ward before the fight.",
      "Life Drain your ally to heal them.",
      "Glimmer Cape saves you."
    ],
    "avoid": "Channeling Life Drain while their stuns are ready.",
    "ahead": "Take Roshan with your team, then push high ground with Nether Blast on towers.",
    "behind": "Defend high ground with the Ward on the ramp."
  },
  {
    "title": "Late game wards",
    "goal": "Aghanim's Scepter and Aeon Disk are common late items.",
    "loop": "Ward before fights, push buildings with Nether Blast, and save allies.",
    "tips": [
      "Keep buyback gold if you can.",
      "Push buildings after fights.",
      "Decrepify to save yourself."
    ],
    "avoid": "Dying first in the fight. Stay behind your team with Decrepify ready.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with the Ward on the ramp."
  }
];

export default timeline;
