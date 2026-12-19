import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Reflection lane and safe farm",
    "goal": "Last hit every creep and stay alive; Terrorblade grows with farm.",
    "loop": "Hit creeps, and use Reflection to slow and hurt a hero who trades with you. Conjure Image to farm and push the wave.",
    "tips": [
      "Falcon Blade and Power Treads (pros: about 6-8 minutes).",
      "Images take more damage than you; send them to farm camps.",
      "Sunder swaps health with a hero; it saves you when you are low."
    ],
    "avoid": "Trading hits in lane. You have low armor early.",
    "ahead": "Push the lane with images and farm the enemy small camp.",
    "behind": "Farm the jungle with images and wait for Manta Style."
  },
  {
    "title": "Manta Style and fast farm",
    "goal": "Manta Style (pros: about 16 minutes) to farm with many images.",
    "loop": "Send images to camps and lanes while you farm the next camp. Metamorphosis makes you ranged and hit hard.",
    "tips": [
      "Metamorphosis also changes your images; use it to farm big camps.",
      "Dragon Lance gives more range in Metamorphosis.",
      "Keep Sunder to save yourself."
    ],
    "avoid": "Joining fights early. You need Eye of Skadi to fight.",
    "ahead": "Push towers with images and Metamorphosis.",
    "behind": "Farm safely and push lanes away from the enemy team."
  },
  {
    "title": "Eye of Skadi and fights",
    "goal": "Eye of Skadi (pros: about 27 minutes) to slow and survive.",
    "loop": "Push with images, join fights with Metamorphosis, and Sunder the enemy with the most health when you are low.",
    "tips": [
      "Images push towers fast; one wave and two images take a tower.",
      "Hurricane Pike (pros: about 25 minutes) keeps jumpers away.",
      "Reflection makes copies of enemies that fight for you."
    ],
    "avoid": "Fighting where they can burst you before you Sunder.",
    "ahead": "Take Roshan and push high ground with images.",
    "behind": "Split push lanes with images and defend near your towers."
  },
  {
    "title": "Late game tower killer",
    "goal": "Butterfly (pros: about 33 minutes) to survive fights.",
    "loop": "Push two lanes with images while you fight with your team in the middle.",
    "tips": [
      "Keep buyback gold.",
      "Sunder their carry when they are full and you are low."
    ],
    "avoid": "Getting caught alone without Sunder.",
    "ahead": "End the game while they are dead; images take buildings fast.",
    "behind": "Split push lanes and force them to come to you."
  }
];

export default timeline;
