import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thunder Clap offlane",
    "goal": "Survive, take experience, and win short trades with Thunder Clap and Cinder Brew.",
    "loop": "Cinder Brew the enemy and the wave, then Thunder Clap to slow and hurt them. Drunken Brawler makes you dodge and hit hard.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Cinder Brew makes enemies take fire damage from your spells.",
      "Primal Split at level 6 splits you into three spirits; it is your big fight spell."
    ],
    "avoid": "Using Thunder Clap on creeps alone. Keep it for heroes.",
    "ahead": "Kill the enemy support with Clap and Brew.",
    "behind": "Farm the camps near your lane and stay alive."
  },
  {
    "title": "Hand of Midas and Primal Split",
    "goal": "Hand of Midas (pros: about 13 minutes) for fast levels and gold.",
    "loop": "Farm, then join fights with Primal Split: the earth spirit stuns, the storm spirit cyclones, and the fire spirit hits.",
    "tips": [
      "Each spirit has its own spells; practice using them.",
      "Primal Split makes you hard to kill; the spirits must all die.",
      "Aghanim's Scepter (pros: about 21 minutes) gives more power."
    ],
    "avoid": "Using Primal Split when the enemy can just run away.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and save Primal Split to defend."
  },
  {
    "title": "Blink Dagger and big splits",
    "goal": "Blink Dagger (pros: about 25 minutes) to start fights.",
    "loop": "Blink in, Thunder Clap, Cinder Brew, then Primal Split and use each spirit's spells.",
    "tips": [
      "Clap first; your spirits keep the debuffs going.",
      "Use the storm spirit's cyclone on their carry.",
      "Use the earth spirit's stun on a key hero."
    ],
    "avoid": "Blinking in without your team close.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground with Primal Split."
  },
  {
    "title": "Late game control",
    "goal": "Assault Cuirass (pros: about 34 minutes) for more armor for your team.",
    "loop": "Walk with your team, blink in, and Primal Split their group.",
    "tips": [
      "Keep buyback gold.",
      "Refresher Orb (pros: about 40 minutes) gives a second Primal Split."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Primal Split them on the ramp."
  }
];

export default timeline;
