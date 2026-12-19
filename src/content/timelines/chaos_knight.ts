import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Chaos Bolt kill lane",
    "goal": "Kill or scare the enemy offlaner with Chaos Bolt and Reality Rift.",
    "loop": "Reality Rift pulls an enemy close, then hit them; Chaos Bolt stuns for a short or long time.",
    "tips": [
      "Power Treads (pros: about 6 minutes) makes your attacks fast.",
      "Chaos Strike critical hits and heals you.",
      "Kill the enemy support when they come close."
    ],
    "avoid": "Fighting the enemy core when your support is not with you.",
    "ahead": "Push the lane and hit the tower.",
    "behind": "Farm the jungle and wait for Armlet."
  },
  {
    "title": "Armlet and illusions",
    "goal": "Armlet of Mordiggian (pros: about 12 minutes) for big damage and health.",
    "loop": "Farm with Armlet, then gank with Reality Rift and Phantasm.",
    "tips": [
      "Phantasm makes illusions that hit hard; use it when you can kill a hero.",
      "Armlet costs health while it is on; turn it off when farming.",
      "Orchid Malevolence stops spells from enemies."
    ],
    "avoid": "Using Phantasm on creeps. Save it for fights.",
    "ahead": "Gank side lanes and take towers.",
    "behind": "Farm safely and wait for Black King Bar."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 25 minutes) to fight inside the enemy team.",
    "loop": "Phantasm, Reality Rift onto a support, and kill them with your illusions.",
    "tips": [
      "Blink Dagger (pros: about 25 minutes) lets you start fights from fog.",
      "Manta Style adds more illusions.",
      "Silver Edge can break a key enemy passive."
    ],
    "avoid": "Running in when the enemy has many area spells ready; your illusions die fast.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend and look for one Phantasm on their carry."
  },
  {
    "title": "Win the long game with your team",
    "goal": "Eye of Skadi and Bloodthorn (pros: about 33-35 minutes) so your illusions hit hard and slow.",
    "loop": "Walk with your team, hide until the enemy shows its stuns, then Reality Rift onto the hero you can kill and Phantasm right away.",
    "tips": [
      "Heart of Tarrasque (pros: about 34 minutes) keeps you alive when they focus you.",
      "Your illusions copy your items, so every damage item makes all of them stronger.",
      "Keep buyback gold; a dead Chaos Knight cannot hold the front line."
    ],
    "avoid": "Phantasm into a hero who clears illusions with one spell while it is ready. Wait until it is used.",
    "ahead": "Push the last towers while the enemy is dead, and send illusions ahead to tank the tower.",
    "behind": "Defend near your base, wait for them to commit on the ramp, then Phantasm their carry."
  }
];

export default timeline;
