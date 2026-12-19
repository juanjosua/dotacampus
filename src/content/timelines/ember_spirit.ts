import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sleight of Fist mid",
    "goal": "Last hit, harass with Sleight of Fist, and win the rune fights.",
    "loop": "Sleight of Fist the wave and the enemy mid together. Searing Chains roots a hero for your hits.",
    "tips": [
      "Phase Boots is a common early item (pros: about 8 minutes).",
      "Flame Guard blocks magic damage and burns enemies near you.",
      "Fire Remnant at level 6 lets you jump to places and back."
    ],
    "avoid": "Using Sleight of Fist when you have no mana to escape after.",
    "ahead": "Rotate to side lanes with Fire Remnant and kill heroes, then come back to mid.",
    "behind": "Farm with Sleight of Fist, stay near your tower, and wait for your items."
  },
  {
    "title": "Mage Slayer and ganks",
    "goal": "Spirit Vessel and Mage Slayer (pros: about 14-17 minutes), then gank the side lanes.",
    "loop": "Clear a wave with Sleight of Fist, send a Fire Remnant to a side lane, jump to it, and root the hero there with Searing Chains.",
    "tips": [
      "Always keep one Fire Remnant charge to jump back out.",
      "You cannot be hit while Sleight of Fist is jumping; use it to dodge a stun or attack.",
      "Searing Chains roots up to two heroes near you; cast it close to them."
    ],
    "avoid": "Jumping in with every Fire Remnant charge. You need one left to get out.",
    "ahead": "Keep ganking side lanes with Fire Remnant, and take the tower after each kill.",
    "behind": "Farm lanes with Sleight of Fist and only fight near your towers until Black King Bar."
  },
  {
    "title": "Black King Bar and team fights",
    "goal": "Black King Bar (pros: about 27 minutes) so stuns cannot stop your combo.",
    "loop": "Wait for the fight to start, Fire Remnant in, Black King Bar, Searing Chains two heroes, and Sleight of Fist the group.",
    "tips": [
      "Eul's Scepter (pros: about 21 minutes) helps you escape and set up chains.",
      "Aghanim's Scepter (pros: about 32 minutes) helps in fights.",
      "Leave one Fire Remnant behind you before you jump in."
    ],
    "avoid": "Starting fights before your team. Let your front line take the first stuns.",
    "ahead": "Take Roshan with your team; jump back out with Fire Remnant if they come.",
    "behind": "Defend high ground and jump onto heroes who climb the ramp alone."
  },
  {
    "title": "Late game jumps",
    "goal": "Shiva's Guard (pros: about 41 minutes) to fight longer and slow the enemy.",
    "loop": "Walk with your team, jump in with Fire Remnants when the fight starts, and jump out before you die.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Push buildings after fights; Fire Remnant gets you to the next lane fast.",
      "Hit the enemy support first; they die fastest to your combo."
    ],
    "avoid": "Using every remnant in a fight you cannot win. Leave and come back.",
    "ahead": "End the game while their heroes are dead, with Fire Remnant to reach their buybacks.",
    "behind": "Defend your base and jump onto heroes who come up the ramp first."
  }
];

export default timeline;
