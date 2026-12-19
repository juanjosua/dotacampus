import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Invisible support",
    "goal": "Keep your carry safe in lane and use Nature's Guise to move unseen near trees.",
    "loop": "Leech Seed the enemy laner when they come close, and Living Armor your carry when they are hit.",
    "tips": [
      "Arcane Boots are the most common first boots.",
      "Nature's Guise hides you near trees.",
      "Living Armor works on towers too."
    ],
    "avoid": "Walking away from trees. You lose your invisibility and are easy to catch.",
    "ahead": "Rotate to mid and help your mid kill the enemy mid with Leech Seed.",
    "behind": "Stay near your tower, pull waves, and Living Armor your carry when they are hit."
  },
  {
    "title": "Overgrowth fights",
    "goal": "Overgrowth at level 6 and Blink Dagger, a common item, to root many heroes.",
    "loop": "Hide near trees, blink in when your team is ready, and Overgrowth the group.",
    "tips": [
      "Overgrowth roots every enemy near you.",
      "Living Armor the tower they push.",
      "Leech Seed heals allies around the target."
    ],
    "avoid": "Blinking in before your team is close enough to hit the rooted heroes.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers with Living Armor and Overgrowth on their dive."
  },
  {
    "title": "Protect your cores",
    "goal": "Solar Crest and Force Staff are common items to help allies.",
    "loop": "Stay hidden, Living Armor allies across the map, and Overgrowth when they group.",
    "tips": [
      "Ward before fights.",
      "Living Armor the ally they jump on.",
      "Force Staff saves an ally."
    ],
    "avoid": "Using Overgrowth on one hero. Wait until it catches the group.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with Overgrowth on the ramp."
  },
  {
    "title": "Late game roots",
    "goal": "Aghanim's Scepter and Refresher Orb are common late items.",
    "loop": "Overgrowth in every big fight and keep your team healthy with Living Armor.",
    "tips": [
      "Keep buyback gold if you can.",
      "Living Armor your towers.",
      "Refresher gives two Overgrowths."
    ],
    "avoid": "Dying first before you cast Overgrowth. Stay hidden until they group.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Overgrowth on the ramp."
  }
];

export default timeline;
