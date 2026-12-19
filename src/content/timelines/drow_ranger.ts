import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Frost Arrows lane",
    "goal": "Last hit well, slow and harass with Frost Arrows, and stay alive.",
    "loop": "Hit the enemy with Frost Arrows when they walk up to a creep, then step back behind your wave.",
    "tips": [
      "Falcon Blade and Power Treads (pros: about 7 minutes).",
      "Gust silences and pushes away heroes who jump on you.",
      "Marksmanship hits harder when no enemy is close, so keep your distance."
    ],
    "avoid": "Standing in front of your creeps. Drow has no escape and little health.",
    "ahead": "Push the wave with Multishot, hit their tower, and farm the camps near your lane.",
    "behind": "Farm the jungle near your tower with Multishot and wait for Dragon Lance."
  },
  {
    "title": "Dragon Lance and pushing",
    "goal": "Yasha and Dragon Lance (pros: about 15-16 minutes) to farm and push towers.",
    "loop": "Clear a wave with Multishot, farm a camp, and push towers with your team while you hit from far.",
    "tips": [
      "Stay behind your team; your range does the work.",
      "Gust the hero who jumps on you or your support.",
      "Groups that take towers early make Drow strong; push with them."
    ],
    "avoid": "Farming far from your team. One hero with a stun can kill you alone.",
    "ahead": "Group and push the next tower; Drow wins early fights at towers.",
    "behind": "Farm safely near your towers with Multishot and wait for Manta Style."
  },
  {
    "title": "Manta Style and fights",
    "goal": "Manta Style (pros: about 23 minutes) to dodge spells and hit more.",
    "loop": "Stand at the back, hit the closest key hero, and Manta Style the moment a stun or silence lands.",
    "tips": [
      "Hurricane Pike (pros: about 24 minutes) pushes away a hero who reaches you.",
      "Stay away from enemies so Marksmanship stays on.",
      "Hide out of vision before fights so they cannot jump you first."
    ],
    "avoid": "Walking first into fog. Let a tough hero lead and hit from behind them.",
    "ahead": "Take Roshan and push high ground; your range is strong at towers.",
    "behind": "Defend high ground: you hit them as they walk up the ramp."
  },
  {
    "title": "Late range and survival",
    "goal": "Black King Bar and Butterfly (pros: about 33 minutes) so jumpers cannot kill you.",
    "loop": "Hit from the back, keep range, use Black King Bar when they jump on you, and keep hitting.",
    "tips": [
      "Silver Edge lets you walk invisible into a better spot.",
      "Hit the hero your team is attacking to end fights fast.",
      "Keep buyback gold; one death late can lose the game."
    ],
    "avoid": "Getting caught alone in a side lane. Push lanes only with vision around you.",
    "ahead": "End the game while their heroes are dead, and hit their buildings from range.",
    "behind": "Defend high ground and wait for them to make a mistake on the ramp."
  }
];

export default timeline;
