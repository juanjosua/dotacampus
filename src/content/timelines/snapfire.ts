import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Scatterblast lane",
    "goal": "Harass with Scatterblast and keep your carry safe.",
    "loop": "Scatterblast the enemy laners when they stand close together, and Cookie your carry out of danger.",
    "tips": [
      "Scatterblast hurts more close up.",
      "Cookie stuns where the ally lands.",
      "Lil' Shredder lowers armor."
    ],
    "avoid": "Using Cookie to jump your carry into danger.",
    "ahead": "Rotate to mid and stun the enemy mid with Cookie.",
    "behind": "Stay near your tower, pull waves, and Cookie your carry away from ganks."
  },
  {
    "title": "Mortimer Kisses fights",
    "goal": "Mortimer Kisses at level 6 and Boots of Travel, a common item.",
    "loop": "Join fights and channel Kisses where they stand together.",
    "tips": [
      "Kisses stun and burn an area.",
      "Stand to the side, safe to channel.",
      "Cookie your offlaner into them."
    ],
    "avoid": "Channeling Kisses where they can reach you. One stun ends it.",
    "ahead": "Take towers with your team after every fight.",
    "behind": "Defend towers with Kisses on the heroes who push them."
  },
  {
    "title": "Blink Dagger Kisses",
    "goal": "Blink Dagger and Black King Bar are common items.",
    "loop": "Blink into range, Black King Bar, and channel Kisses on the group.",
    "tips": [
      "Glimmer Cape saves an ally.",
      "Eul's Scepter is common.",
      "Ward before fights."
    ],
    "avoid": "Blinking in alone before your team is close enough to follow.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with Kisses on the ramp."
  },
  {
    "title": "Late game fire",
    "goal": "Keep Kisses and Black King Bar ready for the big fight.",
    "loop": "Channel Kisses in every big fight and save allies with Cookie.",
    "tips": [
      "Keep buyback gold if you can.",
      "Refresher Orb is a common late item.",
      "Shiva's Guard is common."
    ],
    "avoid": "Dying first before you channel Kisses. Stay to the side until they group.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Kisses on the ramp."
  }
];

export default timeline;
