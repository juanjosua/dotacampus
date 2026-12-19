import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tidebringer offlane",
    "goal": "Win short trades with Tidebringer, and buy Phase Boots (pros: about 7 minutes).",
    "loop": "Hit the enemy laners with Tidebringer through the creeps, and Torrent them when they stand still.",
    "tips": [
      "Tidebringer hits everything in front of you with your next attack.",
      "Torrent stuns and throws enemies up after a short delay.",
      "X Marks the Spot sends a hero back to where you marked them.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Using Torrent on a hero who is walking. Mark them with X first.",
    "ahead": "Push their T1 with your support and take their jungle camps with Tidebringer.",
    "behind": "Stay near the wave for experience, Tidebringer the creeps, and wait for level 6 and Ghostship."
  },
  {
    "title": "Aghanim's Scepter and Ghostship",
    "goal": "Buy Aghanim's Scepter (pros: about 16 minutes) and land Torrent and Ghostship together.",
    "loop": "Smoke with your team, X Marks a hero, Torrent the mark, and send Ghostship at their group.",
    "tips": [
      "Ghostship stuns enemies where it lands and makes your allies take less damage.",
      "X Marks then Torrent on the spot cannot miss.",
      "Ward their jungle before you gank so you can find a target.",
      "Tidebringer clears waves and camps fast between fights."
    ],
    "avoid": "Sending Ghostship where their heroes will not be. Aim it where they must stand.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with X and Torrent.",
    "behind": "Defend towers with your team and send Ghostship at the group that dives under your tower."
  },
  {
    "title": "Black King Bar and front line fights",
    "goal": "Buy Black King Bar (pros: about 26 minutes) and stand in front with Tidebringer hits.",
    "loop": "Join fights with your team, Ghostship their group, Torrent them, and hit everyone with Tidebringer.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Ghostship lowers the damage your team takes.",
      "Ward around Roshan before your team goes there.",
      "X Marks can save an ally who is caught."
    ],
    "avoid": "Going in before your team is close. Torrent and Ghostship need your team to follow up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Ghostship the group that walks up."
  },
  {
    "title": "Late game control",
    "goal": "Control big fights with Ghostship and Torrent, and buy Heart of Tarrasque (pros: about 30 minutes) or Shiva's Guard.",
    "loop": "Stay near your team, X Marks their key hero, Torrent and Ghostship their group, and hit with Tidebringer.",
    "tips": [
      "Keep buyback gold in the late game.",
      "X Marks can pull back an ally who walks too deep.",
      "Send Ghostship at their high-ground ramp when your team pushes.",
      "Tidebringer hits their whole group in front of you."
    ],
    "avoid": "Dying first before you cast Ghostship. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Ghostship ready for their buybacks.",
    "behind": "Defend your base and Ghostship the group that walks up the ramp."
  }
];

export default timeline;
