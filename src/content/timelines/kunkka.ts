import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tidebringer offlane",
    "goal": "Take experience, harass with Tidebringer, and farm the wave with cleave.",
    "loop": "Tidebringer hits a creep and cleaves to the enemy behind it. Torrent stuns a hero who stands still.",
    "tips": [
      "Phase Boots (pros: about 7 minutes).",
      "X Marks the Spot brings a hero back to where you marked them; use it with Torrent.",
      "Tidebringer also farms camps fast."
    ],
    "avoid": "Missing Torrent. It has a delay; aim where they will be.",
    "ahead": "Kill the enemy support with X Marks and Torrent.",
    "behind": "Farm the camps near your lane with Tidebringer."
  },
  {
    "title": "Aghanim's Scepter and Ghostship",
    "goal": "Aghanim's Scepter (pros: about 16 minutes) for a stronger fight.",
    "loop": "Farm, then join fights: Ghostship the group and Torrent the heroes who are stunned.",
    "tips": [
      "Ghostship stuns and delays damage for your team.",
      "X Marks your ally to save them.",
      "Spirit Vessel (pros: about 17 minutes) stops healing."
    ],
    "avoid": "Missing Ghostship. Aim where they will be.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and defend with Ghostship."
  },
  {
    "title": "Black King Bar and front line fights",
    "goal": "Black King Bar (pros: about 26 minutes) so you can stand in the fight and keep cleaving.",
    "loop": "Ghostship where the enemy stands, Torrent the stunned group, then Black King Bar and cleave them with Tidebringer.",
    "tips": [
      "Ghostship delays part of the damage your team takes, so your team can fight longer.",
      "Armlet of Mordiggian (pros: about 27 minutes) adds damage and health.",
      "Tidebringer hits every hero in the cleave; hit the one in front of the group."
    ],
    "avoid": "Starting fights without your team. Ghostship and Torrent set up kills; they do not kill alone.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground; the narrow ramp makes Ghostship and Torrent easy to land."
  },
  {
    "title": "Late game control",
    "goal": "Heart of Tarrasque (pros: about 30 minutes) and Shiva's Guard (about 36) to tank long fights.",
    "loop": "Walk with your team, Ghostship the group when they show, Torrent the heroes it stunned, and cleave.",
    "tips": [
      "Keep buyback gold.",
      "X Marks the Spot on their carry pulls them back into your team after they jump away.",
      "X Marks an ally who is caught to bring them back to safety."
    ],
    "avoid": "Throwing Ghostship where the enemy is not yet standing. Wait until they commit to the fight.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and Ghostship them when they group on the ramp."
  }
];

export default timeline;
