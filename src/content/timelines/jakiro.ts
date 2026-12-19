import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dual Breath lane",
    "goal": "Win the lane with Dual Breath and Ice Path, and set up kills for your carry.",
    "loop": "Dual Breath both laners when they stand in line, Ice Path them when your carry can follow, and pull the small camp.",
    "tips": [
      "Dual Breath slows and burns every enemy in a cone.",
      "Ice Path stuns every enemy it hits after a short delay.",
      "Liquid Fire burns a building or hero and slows their attacks.",
      "Boots of Speed are the first pro item on this role (pros: about 9 minutes)."
    ],
    "avoid": "Using Ice Path on a hero who is walking freely. Aim it where they must stand still.",
    "ahead": "Push their T1 with Liquid Fire on the tower, then rotate to mid with Ice Path.",
    "behind": "Stay near your tower and keep Ice Path for the hero who dives your carry."
  },
  {
    "title": "Macropyre fights",
    "goal": "Use Macropyre at level 6 to burn their team in fights, and push towers with Liquid Fire.",
    "loop": "Join fights, Ice Path their group, cast Macropyre where they will stand, and Dual Breath them.",
    "tips": [
      "Macropyre leaves fire on the ground that burns enemies who stand in it.",
      "Liquid Fire on a tower makes it fall fast.",
      "Ward the jungle so you push safely.",
      "Force Staff saves you or an ally (pros: about 24 minutes)."
    ],
    "avoid": "Casting Macropyre where they can walk out at once. Ice Path them first.",
    "ahead": "Take towers with Liquid Fire after every won fight; it makes towers fall much faster.",
    "behind": "Defend towers with Macropyre on the ground they must walk through, and Ice Path them when they dive."
  },
  {
    "title": "Burn their team",
    "goal": "Keep their team burning in every fight and save your cores with Force Staff and Glimmer Cape.",
    "loop": "Stand behind your team, Ice Path the group, Macropyre the line they stand on, and save the ally they jump.",
    "tips": [
      "Aether Lens adds cast range so you stay safe.",
      "Macropyre in a narrow place hurts the most.",
      "Ward before Roshan and fight in narrow places.",
      "Dual Breath slows heroes who try to run out of the fire."
    ],
    "avoid": "Standing in front of your team. Jakiro is slow and easy to catch.",
    "ahead": "Take Roshan after a won fight and push high ground with Liquid Fire on their towers.",
    "behind": "Fight only near your towers, where Macropyre covers the path they must walk to reach you."
  },
  {
    "title": "Late game fire",
    "goal": "Land Ice Path and Macropyre in every big fight, and keep yourself alive behind your team.",
    "loop": "Stay behind your team, Ice Path when they group, Macropyre where they fight, and save allies with Force Staff.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Solar Crest are common late items.",
      "Macropyre on their ramp when you push.",
      "Liquid Fire still takes buildings down fast in the late game."
    ],
    "avoid": "Dying first before you cast Ice Path. Stay behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Liquid Fire on their buildings.",
    "behind": "Defend your base with Macropyre on the ramp and Ice Path the first group that walks up."
  }
];

export default timeline;
