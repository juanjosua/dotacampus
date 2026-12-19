import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arcane Orb mid",
    "goal": "Last hit, harass with Arcane Orb, and build your mana pool.",
    "loop": "Turn Arcane Orb on when you hit the enemy mid and off when you last hit creeps, so you keep mana for fights.",
    "tips": [
      "Power Treads (pros: about 6 minutes) and Hand of Midas (about 9) are common.",
      "Astral Imprisonment hides a hero for a few seconds; use it to save yourself, an ally, or to set up a stun.",
      "Arcane Orb damage grows with your mana; every Intelligence item makes it stronger."
    ],
    "avoid": "Spending your mana on creeps. Arcane Orb is for heroes.",
    "ahead": "Push the tower and walk to a side lane with Astral Imprisonment ready.",
    "behind": "Farm the wave and the camps near mid; you are strong later."
  },
  {
    "title": "Mana items and fights",
    "goal": "Witch Blade or Orchid Malevolence (pros: about 13-15 minutes) for more mana and damage.",
    "loop": "Farm lanes, then join fights from the back: Astral Imprisonment their support, hit their weakest hero with Arcane Orb.",
    "tips": [
      "Sanity's Eclipse hits harder on heroes with less mana than you.",
      "Objurgation shields you by burning your mana instead of health.",
      "Astral Imprisonment on an ally saves them from a stun or a dive."
    ],
    "avoid": "Casting Sanity's Eclipse on heroes with a big mana pool. It does little to them.",
    "ahead": "Take towers with your team and Arcane Orb heroes who defend.",
    "behind": "Farm safely and keep your mana high for the next fight."
  },
  {
    "title": "Blink Dagger and Sanity's Eclipse",
    "goal": "Blink Dagger (pros: about 19 minutes) and Hurricane Pike (about 25) to place Sanity's Eclipse well.",
    "loop": "Wait at the back, blink in when the enemy is grouped, Sanity's Eclipse, and Hurricane Pike out if they jump on you.",
    "tips": [
      "Sanity's Eclipse hits a big area; hit three or more heroes.",
      "Astral Imprisonment yourself to escape if you are caught.",
      "Hurricane Pike gives range so you can hit from far."
    ],
    "avoid": "Blinking in before their stuns are used. You die fast if they catch you.",
    "ahead": "Take Roshan and push high ground with your team.",
    "behind": "Defend high ground and Sanity's Eclipse the group on the ramp."
  },
  {
    "title": "Late game mana",
    "goal": "Aghanim's Scepter (pros: about 31 minutes) and more Intelligence items.",
    "loop": "Stay at the back, hit with Arcane Orb, and use Sanity's Eclipse when the enemy is grouped.",
    "tips": [
      "Keep buyback gold.",
      "Scythe of Vyse stops a dangerous hero before the fight.",
      "Push buildings after fights with Arcane Orb off to save mana."
    ],
    "avoid": "Walking alone into fog. You have little health and few escapes.",
    "ahead": "End the game while their heroes are dead; you deal the most damage on your team.",
    "behind": "Defend your base, Astral Imprisonment their jumper, and Eclipse their group on the ramp."
  }
];

export default timeline;
