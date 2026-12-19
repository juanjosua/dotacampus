import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Invisible support",
    "goal": "Keep your carry safe in the lane, harass with Leech Seed, and use Nature's Guise to move unseen near trees.",
    "loop": "Leech Seed the enemy laner who walks up, Living Armor your carry when they take hits, and pull the small camp when the wave pushes in.",
    "tips": [
      "Arcane Boots are the most common first boots in public games.",
      "Nature's Guise makes you invisible when you stand near trees.",
      "Living Armor can be cast on any ally or building on the map.",
      "Leech Seed drains the target and heals your allies near them."
    ],
    "avoid": "Walking away from the trees in lane. You lose your invisibility and become an easy target.",
    "ahead": "Rotate to mid through the trees and help your mid kill their mid with Leech Seed and Nature's Grasp.",
    "behind": "Stay near your tower, pull waves, and keep Living Armor on your carry when they are hit."
  },
  {
    "title": "Overgrowth fights",
    "goal": "Get Overgrowth at level 6 and Blink Dagger, a common item, to root many heroes at once.",
    "loop": "Hide near trees close to the fight, blink in when your team is ready, Overgrowth the group, and Leech Seed the key hero.",
    "tips": [
      "Overgrowth roots every enemy near you, but they can still cast spells.",
      "Living Armor the tower they push from anywhere on the map.",
      "Nature's Grasp grows vines that slow and hurt enemies who walk through them.",
      "Ward the river so you know when they move."
    ],
    "avoid": "Blinking in before your team is close enough to hit the rooted heroes. Overgrowth alone kills no one.",
    "ahead": "Take towers with your team after every won fight, with Living Armor on the ally who tanks the tower.",
    "behind": "Defend towers with Living Armor on the building and Overgrowth when they dive under it."
  },
  {
    "title": "Protect your cores",
    "goal": "Help your cores with Solar Crest and Force Staff, common items here, and keep Overgrowth for big fights.",
    "loop": "Stay hidden near trees, Living Armor allies across the map, and Overgrowth when their team groups up.",
    "tips": [
      "Solar Crest gives an ally extra armor for a short time.",
      "Force Staff moves an ally out of danger.",
      "Living Armor the ally they jump on.",
      "Ward before Roshan and fight near trees."
    ],
    "avoid": "Using Overgrowth on one hero. Wait until it catches the group, or their team walks out free.",
    "ahead": "Take Roshan after a won fight, then push high ground with Living Armor on your cores.",
    "behind": "Defend high ground with Overgrowth on the ramp, where they must walk close together."
  },
  {
    "title": "Late game roots",
    "goal": "Root their team in every big fight and keep your cores alive, with Aghanim's Scepter or Refresher Orb as common late items.",
    "loop": "Stay hidden until they group, Overgrowth the most heroes, and keep Living Armor on whoever is being hit.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you two Overgrowths in one fight.",
      "Aghanim's Scepter is a common late item for this hero.",
      "Living Armor your towers when they push."
    ],
    "avoid": "Dying first before you cast Overgrowth. Stay hidden until they commit to a fight.",
    "ahead": "End the game while their heroes are dead, with Living Armor on your cores as they hit buildings.",
    "behind": "Defend your base with Overgrowth on the ramp and Living Armor on your towers."
  }
];

export default timeline;
