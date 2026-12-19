import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fissure and roaming",
    "goal": "Help your lane win with Fissure, then roam to mid and the other side lane.",
    "loop": "Fissure blocks a hero's path and stuns them; Enchant Totem makes your next hit very strong. Aftershock stuns everyone near you each time you cast a spell.",
    "tips": [
      "Soul Ring (pros: about 7 minutes) gives you mana for more spells.",
      "Fissure can block a hero against a wall; they cannot escape.",
      "Echo Slam at level 6 hurts more for each enemy unit near you."
    ],
    "avoid": "Using Fissure badly and blocking your own team.",
    "ahead": "Roam to mid and kill the enemy mid with Fissure and Totem.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Blink Dagger and Echo Slam",
    "goal": "Blink Dagger (pros: about 12 minutes) for your first big Echo Slam.",
    "loop": "Wait in fog, blink into the enemy group, Echo Slam, then Enchant Totem and Fissure.",
    "tips": [
      "Echo Slam hits harder the more enemies are near you.",
      "Aftershock stuns after each spell; cast many spells in a row.",
      "Tell your team before you blink."
    ],
    "avoid": "Blinking in on one hero. Echo Slam is worth the most on three or more.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Echo Slam to defend a tower."
  },
  {
    "title": "Big Echo Slams",
    "goal": "Aghanim's Scepter (pros: about 23 minutes) lets Enchant Totem jump you into the fight.",
    "loop": "Hide near the fight, blink in when they group, Echo Slam, and Fissure the heroes who run.",
    "tips": [
      "Black King Bar (pros: about 29 minutes) keeps you safe.",
      "Fight near Roshan; enemies stand close.",
      "Enemy illusions and summons make Echo Slam stronger."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Echo Slam them on the ramp."
  },
  {
    "title": "Late game initiator",
    "goal": "Octarine Core (pros: about 35 minutes) for more spells.",
    "loop": "Walk with your team, hide, and Echo Slam their group.",
    "tips": [
      "Keep buyback gold.",
      "Fissure blocks their escape."
    ],
    "avoid": "Using Echo Slam on a split enemy.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Echo Slam them on the ramp."
  }
];

export default timeline;
