import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spear of Mars offlane",
    "goal": "Take experience, harass with God's Rebuke, and stun with Spear of Mars.",
    "loop": "God's Rebuke the enemy and the wave, and Spear of Mars a hero toward a tree or a wall to stun them.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Bulwark blocks damage from the front.",
      "Arena of Blood at level 6 traps heroes inside."
    ],
    "avoid": "Throwing Spear of Mars into open ground. It stuns only when it pins a hero to a wall or tree.",
    "ahead": "Kill the enemy support with Spear of Mars and God's Rebuke.",
    "behind": "Farm the camps near your lane and stay alive with Bulwark."
  },
  {
    "title": "Blink Dagger and Arena of Blood",
    "goal": "Blink Dagger (pros: about 15 minutes) to start fights.",
    "loop": "Blink in, Arena of Blood the group, and Spear of Mars a hero into the arena wall.",
    "tips": [
      "The arena wall stops heroes from leaving; Spear stuns on it.",
      "God's Rebuke hits everyone in front of you.",
      "Eul's Scepter (pros: about 16 minutes) helps set up."
    ],
    "avoid": "Arena of Blood on one hero.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Arena to defend a tower."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 24 minutes) to fight in the arena.",
    "loop": "Blink in, Black King Bar, Arena of Blood, and Spear and Rebuke the group.",
    "tips": [
      "Aghanim's Scepter (pros: about 28 minutes) gives more power.",
      "Bulwark protects you from the front.",
      "Fight near Roshan; enemies stand close."
    ],
    "avoid": "Blinking in before your team. Wait until they are close enough to follow you in.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Arena them on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Shiva's Guard (pros: about 33 minutes) to fight longer.",
    "loop": "Walk with your team, blink in, and Arena of Blood their group.",
    "tips": [
      "Keep buyback gold.",
      "Scythe of Vyse (pros: about 37 minutes) stops a key hero."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Arena them on the ramp."
  }
];

export default timeline;
