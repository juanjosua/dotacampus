import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Earthbind mid",
    "goal": "Last hit, harass with Earthbind and Poof, and reach Divided We Stand.",
    "loop": "Earthbind the enemy mid and Poof onto them for damage.",
    "tips": [
      "Power Treads are the usual first boots.",
      "Ransack steals health on every hit.",
      "Dig heals and makes you invulnerable."
    ],
    "avoid": "Letting one Meepo die. When one dies, all of them die.",
    "ahead": "Kill the enemy mid and take the tower.",
    "behind": "Farm the jungle with your clones near your tower."
  },
  {
    "title": "Farm with clones",
    "goal": "Dragon Lance and Blink Dagger are common items.",
    "loop": "Farm many camps at once with your clones, then gank with nets and Poofs.",
    "tips": [
      "Each Meepo can farm a different camp.",
      "Poof to another Meepo to escape.",
      "Net and Poof a lone hero to kill them fast."
    ],
    "avoid": "Fighting heroes with area spells. They hit every Meepo at once.",
    "ahead": "Gank side lanes and take towers after each kill.",
    "behind": "Farm safely and pick off heroes who walk alone."
  },
  {
    "title": "Blink fights",
    "goal": "Sange and Yasha for more health, so area spells do not kill your clones.",
    "loop": "Blink in, Earthbind, Poof all Meepos in, and kill one hero.",
    "tips": [
      "Pull a low Meepo out of the fight.",
      "Dig the Meepo they focus.",
      "Take Roshan with your clones."
    ],
    "avoid": "Fighting long fights. Meepo wins short fights against one hero.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and pick off heroes who climb alone."
  },
  {
    "title": "End before late",
    "goal": "Meepo falls off late; end the game early.",
    "loop": "Push with your team and pick off heroes.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after every kill.",
      "Avoid heroes with big area spells."
    ],
    "avoid": "Waiting for late game. Their carries outgrow you.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and pick off heroes who walk up alone."
  }
];

export default timeline;
