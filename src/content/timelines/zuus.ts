import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arc Lightning mid",
    "goal": "Last hit with Arc Lightning and harass with Lightning Bolt.",
    "loop": "Arc Lightning the wave and the enemy mid. Lightning Bolt them when they stand still.",
    "tips": [
      "Arcane Boots are the most common first boots.",
      "Static Field adds damage to every spell.",
      "Heavenly Jump escapes ganks."
    ],
    "avoid": "Using all your mana on the wave and having none left when they gank.",
    "ahead": "Kill the enemy mid, then rotate to side lanes with Bolt and Arc Lightning.",
    "behind": "Farm the wave near your tower with Arc Lightning and wait for level 6."
  },
  {
    "title": "Wrath for kills",
    "goal": "Thundergod's Wrath at level 6 to finish heroes across the map.",
    "loop": "Farm with spells and Wrath to finish heroes who escape fights.",
    "tips": [
      "Wrath hits every enemy hero.",
      "Bolt shows the area.",
      "Aghanim's Scepter is common."
    ],
    "avoid": "Wasting Wrath on heroes with full health. Save it to finish low ones.",
    "ahead": "Take towers with your team after every fight your Wrath decides.",
    "behind": "Farm safely and Wrath from far away to help your team in fights."
  },
  {
    "title": "Fights from the back",
    "goal": "Kaya and Sange and Aether Lens are common items.",
    "loop": "Stand at the back, cast on the group, and Wrath low heroes.",
    "tips": [
      "Heavenly Jump away from divers.",
      "Bolt invisible heroes.",
      "Take Roshan with your team."
    ],
    "avoid": "Standing in front of your team. You have little health and die first.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with spells on the ramp."
  },
  {
    "title": "Late game lightning",
    "goal": "Refresher Orb and Octarine Core are common late items.",
    "loop": "Cast on the group from the back and Wrath twice with Refresher.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Aeon Disk saves you.",
      "Avoid Nether Ward."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with spells on the ramp."
  }
];

export default timeline;
