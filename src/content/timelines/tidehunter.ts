import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Gush and Anchor Smash offlane",
    "goal": "Take experience, harass with Gush and Anchor Smash, and stay alive with Kraken Shell.",
    "loop": "Gush the enemy hero to slow and lower armor, then Anchor Smash them and the wave together.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Kraken Shell blocks damage and removes debuffs when you take enough damage.",
      "Ravage at level 6 stuns everyone around you."
    ],
    "avoid": "Using Anchor Smash only on creeps. Hit heroes with it too.",
    "ahead": "Kill the enemy support with Gush and Anchor Smash.",
    "behind": "Farm the camps near your lane and stay alive."
  },
  {
    "title": "Blink Dagger and Ravage",
    "goal": "Blink Dagger (pros: about 21 minutes) for your first big Ravage.",
    "loop": "Wait in fog, blink into the enemy group, Ravage, and Anchor Smash them.",
    "tips": [
      "Ravage hits everyone in a big circle around you.",
      "Aghanim's Scepter (pros: about 22 minutes) gives more power.",
      "Tell your team before you blink."
    ],
    "avoid": "Blinking in on one hero. Ravage is worth the most on three or more.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Ravage to defend a tower."
  },
  {
    "title": "Big Ravages",
    "goal": "Shiva's Guard (pros: about 34 minutes) for more fighting power.",
    "loop": "Hide near the fight, blink in when they group, Ravage, and Anchor Smash.",
    "tips": [
      "Fight near Roshan; enemies stand close.",
      "Kraken Shell keeps you alive in the middle.",
      "Gush their carry to slow them."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Ravage them on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Refresher Orb (pros: about 44 minutes) for a second Ravage.",
    "loop": "Walk with your team, hide, and Ravage their group.",
    "tips": [
      "Keep buyback gold.",
      "Black King Bar (pros: about 36 minutes) keeps you safe."
    ],
    "avoid": "Using Ravage on a split enemy.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Ravage them on the ramp."
  }
];

export default timeline;
