import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Farm with images",
    "goal": "Last hit every creep and stay safe. Naga is weak now and strong later.",
    "loop": "Hit creeps, use Mirror Image to farm the wave and nearby camps, and Ensnare enemies who come close.",
    "tips": [
      "Power Treads are the most common first item.",
      "Images take extra damage; keep them on creeps.",
      "Ensnare holds a hero in place."
    ],
    "avoid": "Fighting early. Farm and grow until you have items.",
    "ahead": "Push the lane and farm their jungle with images.",
    "behind": "Farm the jungle near your tower with images."
  },
  {
    "title": "Manta Style farm",
    "goal": "Manta Style for more images, stats and speed.",
    "loop": "Send images to farm many camps and lanes at once, and join fights only near your towers.",
    "tips": [
      "Rip Tide lowers armor around you and your images.",
      "Song of the Siren stops a bad fight.",
      "Heart of Tarrasque is common for health."
    ],
    "avoid": "Using Song to start fights your team is not ready for.",
    "ahead": "Push towers with images while you keep farming camps with the others.",
    "behind": "Farm safely with images and use Song to save your team."
  },
  {
    "title": "Butterfly and Skadi",
    "goal": "Butterfly and Eye of Skadi are common items to hit harder and survive.",
    "loop": "Push lanes with images, and fight with Rip Tide and images when your team is ready.",
    "tips": [
      "Song lets your team get in place.",
      "Send images to push other lanes.",
      "Take Roshan with images."
    ],
    "avoid": "Using Song when your team needs to fight now.",
    "ahead": "Take Roshan with your team, then push high ground with images in front.",
    "behind": "Defend high ground and Song when they climb."
  },
  {
    "title": "Late game carry",
    "goal": "Naga is strongest now; push lanes and win fights with images.",
    "loop": "Push with images, fight with your team, and keep Song for the big fight.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with images.",
      "Avoid heroes who kill images fast."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Song on the ramp."
  }
];

export default timeline;
