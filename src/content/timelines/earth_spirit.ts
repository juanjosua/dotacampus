import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stones and early rotations",
    "goal": "Last hit, win rune fights, and rotate to side lanes with Rolling Boulder and Boulder Smash.",
    "loop": "Kick a stone with Boulder Smash to hurt and slow, Rolling Boulder through a stone to stun, and Geomagnetic Grip a stone to silence.",
    "tips": [
      "Power Treads (pros: about 8 minutes).",
      "Stone Remnants make every spell stronger; keep charges for fights.",
      "Rotate to a side lane after each rune; your stun works best on heroes far from their tower."
    ],
    "avoid": "Using all your stones on harass. With no stones you have no stun or escape.",
    "ahead": "Keep rotating with your support and kill heroes in side lanes.",
    "behind": "Stay mid, take experience, and only rotate with a stun from a teammate."
  },
  {
    "title": "Spirit Vessel and team ganks",
    "goal": "Spirit Vessel (pros: about 14 minutes) to stop enemy healing and finish kills.",
    "loop": "Smoke with your team, Rolling Boulder onto a lone hero, Boulder Smash them to your team and Geomagnetic Grip to silence.",
    "tips": [
      "Boulder Smash can also kick an ally out of danger.",
      "Magnetize spreads damage and silences the enemy group.",
      "Use Spirit Vessel on heroes who heal a lot."
    ],
    "avoid": "Rolling into four heroes alone. Your spells set up kills; they do not kill on their own.",
    "ahead": "Keep ganking and take towers after each kill.",
    "behind": "Defend with stones and save allies with Boulder Smash."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 23 minutes) so you can roll in without being stopped.",
    "loop": "Black King Bar, roll in, Magnetize the group, then kick and grip heroes into your team.",
    "tips": [
      "Kaya and Sange or Heart of Tarrasque (pros: about 30-31 minutes) keep you alive.",
      "Silence their spell casters with Geomagnetic Grip.",
      "Save an ally with Boulder Smash if they get caught."
    ],
    "avoid": "Starting fights before your team is close.",
    "ahead": "Take Roshan and push high ground with your team.",
    "behind": "Defend high ground and kick heroes who climb the ramp back down."
  },
  {
    "title": "Late game control",
    "goal": "Shiva's Guard (pros: about 35 minutes) to fight longer and slow the enemy.",
    "loop": "Walk with your team, Magnetize the group in fights, and silence their key casters.",
    "tips": [
      "Keep stones for big fights.",
      "Keep buyback gold.",
      "Kick their carry into your team at the start of a fight."
    ],
    "avoid": "Being the first hero they see in fog. You start fights with your team, not alone.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base, kick their key hero into your team, and turn the fight."
  }
];

export default timeline;
