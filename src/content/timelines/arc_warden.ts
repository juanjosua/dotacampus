import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Flux mid",
    "goal": "Win the mid lane with Flux and Spark Wraith, and farm fast toward Hand of Midas, a common first item.",
    "loop": "Last hit, Flux the enemy mid when they stand alone, and place Spark Wraiths in their path.",
    "tips": [
      "Flux only hurts and slows while the target has no other enemy unit next to it, so cast it on heroes who stand alone.",
      "Spark Wraith hits the first enemy who walks into it after a delay.",
      "Magnetic Field gives evasion and attack speed to heroes inside it.",
      "Power Treads are the most common first boots in public games."
    ],
    "avoid": "Standing in a long fight with the enemy mid before level 6. Arc is weak early.",
    "ahead": "Use Tempest Double to farm two places at once and gank side lanes with Flux.",
    "behind": "Farm the wave under your tower and use the double to farm a safe camp."
  },
  {
    "title": "Two of you",
    "goal": "Farm with Tempest Double and finish Mjollnir or Manta Style, common items for this hero.",
    "loop": "Send the double to farm another lane, use both Midas and both item sets, and gank with Flux.",
    "tips": [
      "Tempest Double has your items, so use their actives twice.",
      "Spark Wraiths push waves from far away.",
      "Magnetic Field protects your tower from right-click heroes.",
      "Blink Dagger is common for escaping ganks."
    ],
    "avoid": "Sending your double into fog without vision. It dies and gives gold.",
    "ahead": "Push towers with the double while you farm elsewhere, and take their jungle camps when they cannot answer.",
    "behind": "Farm safely near your towers, push waves from range with Spark Wraith, and wait for your next big item."
  },
  {
    "title": "Split push",
    "goal": "Push the lanes they leave while your team holds the middle, and buy Black King Bar or Bloodthorn.",
    "loop": "Push one lane with the double, another with yourself, and join fights with Magnetic Field.",
    "tips": [
      "Magnetic Field stops right-click damage on your team.",
      "Bloodthorn silences their key hero, and the double can cast it a second time.",
      "Ward around Roshan before you or your team go there.",
      "Keep a TP ready to join fights."
    ],
    "avoid": "Joining a fight with no items or spells ready. Wait for cooldowns.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Push far lanes to make them split up, and defend your towers with Magnetic Field against right-click heroes."
  },
  {
    "title": "Late game double",
    "goal": "Push lanes and fight with two heroes' worth of items in every big fight.",
    "loop": "Split push with one Arc, fight with the other, and use every item active twice when the big fight comes.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse and Eye of Skadi are common late items.",
      "Push far lanes with the double to make their team split.",
      "Cast Magnetic Field on your high ground when they try to push."
    ],
    "avoid": "Losing the double in a bad fight. Its death gives gold and costs you time.",
    "ahead": "End the game while their heroes are dead, with the double pushing a second lane at the same time.",
    "behind": "Defend your base with Magnetic Field on the ramp, and push far lanes with the double to buy time."
  }
];

export default timeline;
