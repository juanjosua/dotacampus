import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tough mid with Breathe Fire",
    "goal": "Win the mid lane with Breathe Fire and Dragon Tail, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Breathe Fire the wave and the enemy mid, then Dragon Tail them and hit.",
    "tips": [
      "Dragon Tail stuns a hero who walks too close.",
      "Dragon Knight has high armor; you win hit trades.",
      "Elder Dragon Form makes you ranged and good at pushing."
    ],
    "avoid": "Diving the tower too early. Dragon Knight has no escape spell when they stun you.",
    "ahead": "Take their tower with Elder Dragon Form at level 6, then gank a side lane.",
    "behind": "Push the wave and farm the camps near your tower until Elder Dragon Form."
  },
  {
    "title": "Blink Dagger and tower pushes",
    "goal": "Blink Dagger (pros: about 12 minutes), then take towers in Elder Dragon Form.",
    "loop": "Push a lane in dragon form, walk with your team to the next tower, and blink onto the hero who comes to defend with Dragon Tail.",
    "tips": [
      "Elder Dragon Form hits buildings hard and makes you ranged.",
      "Dragon Tail stuns from range while you are a dragon.",
      "Your high armor lets you tank tower hits while your team pushes."
    ],
    "avoid": "Blinking onto a hero when your team is too far to follow. Dragon Knight has no escape.",
    "ahead": "Group with your team and take a tower every time Elder Dragon Form is ready.",
    "behind": "Push the side lanes in dragon form and farm the camps near them until Black King Bar."
  },
  {
    "title": "Black King Bar and the front line",
    "goal": "Black King Bar (pros: about 22 minutes) so you can stay in the middle of the enemy.",
    "loop": "Turn into a dragon, blink in, Black King Bar, Dragon Tail their key hero and Breathe Fire the group.",
    "tips": [
      "Breathe Fire lowers enemy damage; cast it on their carry.",
      "Aghanim's Scepter (pros: about 31 minutes) makes you stronger in long fights.",
      "Hit buildings with splash damage after every won fight."
    ],
    "avoid": "Using Black King Bar before they show their stuns; you need it for the second half of the fight.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground; your splash damage hurts everyone who climbs the ramp together."
  },
  {
    "title": "Late game tank",
    "goal": "Octarine Core (pros: about 34 minutes) so Elder Dragon Form and Dragon Tail are ready more often.",
    "loop": "Walk in front of your team, take the first spells, Dragon Tail their carry and keep hitting.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Overwhelming Blink (pros: about 43 minutes) is a common last item.",
      "Push buildings in dragon form; you take them fast."
    ],
    "avoid": "Starting a fight when Black King Bar is on cooldown. Without it you are stunned until you die.",
    "ahead": "End the game while their heroes are dead; push the last buildings in dragon form.",
    "behind": "Defend your base, wait for them to climb the ramp, then Dragon Tail their carry."
  }
];

export default timeline;
