import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Exort lane and Forge Spirits",
    "goal": "Last hit well, win the rune fights, and keep your health high until your first item.",
    "loop": "Invoke Forge Spirit and push the wave with it. Cold Snap or Alacrity when an enemy trades with you. Sun Strike a hero who is low anywhere on the map.",
    "tips": [
      "Keep Quas or Exort orbs active while you last hit to have regen or damage.",
      "Meteor Hammer (pros: about 11 minutes) pushes lanes and takes towers.",
      "Tell your team when Sun Strike is ready; low heroes far away can die."
    ],
    "avoid": "Invoking spells and forgetting your orbs. Wrong orbs make your hero weak.",
    "ahead": "Take the tower with Forge Spirits and Meteor Hammer, then help the side lanes.",
    "behind": "Farm safely with Forge Spirits and the jungle camps near mid until your items."
  },
  {
    "title": "Push and fight with combos",
    "goal": "Boots of Travel (pros: about 15 minutes) so you can be in every fight and lane.",
    "loop": "Farm a lane, teleport to fights, and use a short combo: Tornado, then Chaos Meteor and Deafening Blast.",
    "tips": [
      "Pick two spells you will use in the next fight and keep them ready.",
      "Cold Snap stops heroes who channel or teleport.",
      "Ghost Walk helps you escape if you are caught alone."
    ],
    "avoid": "Starting your long combo in front of the enemy without Black King Bar.",
    "ahead": "Push towers with your team after won fights; Forge Spirits help hit buildings.",
    "behind": "Farm with Boots of Travel and join fights near your towers from far away."
  },
  {
    "title": "Black King Bar and team fights",
    "goal": "Black King Bar (pros: about 22 minutes) and fight around towers and Roshan.",
    "loop": "Stand back, wait for the enemy to show, then Black King Bar and cast your big combo on the group.",
    "tips": [
      "Chaos Meteor and Deafening Blast hit many enemies in a line.",
      "Ice Wall slows heroes who chase your team.",
      "Blink Dagger lets you start fights from far away."
    ],
    "avoid": "Casting your best spells on one hero when three are close together.",
    "ahead": "Take Roshan with your team, then push high ground behind your creeps and Forge Spirits.",
    "behind": "Defend from your high ground: Tornado and Chaos Meteor on the ramp hit everyone who climbs it."
  },
  {
    "title": "Late game magic",
    "goal": "Shiva's Guard and Octarine Core (pros: about 33 minutes) for more spells and fewer cooldowns.",
    "loop": "Keep your combo ready, fight with your team, and Sun Strike low heroes who run.",
    "tips": [
      "Scythe of Vyse stops a dangerous hero before the fight starts.",
      "Aeon Disk saves you if they jump on you first.",
      "Buyback gold matters: one death can lose the game."
    ],
    "avoid": "Farming far from your team when the enemy is grouped. They will catch you or take a free tower.",
    "ahead": "Fight next to Roshan or the enemy towers and end the game while their heroes are dead.",
    "behind": "Defend your base with Ice Wall and Chaos Meteor on the ramp, and wait for one combo that turns the fight."
  }
];

export default timeline;
