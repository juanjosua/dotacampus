import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Devour and farm the offlane",
    "goal": "Take experience, farm with Devour, and stay alive with Scorched Earth.",
    "loop": "Devour a big creep for gold and its spell, Scorched Earth to burn enemies near you and heal, and Infernal Blade to hurt and stun.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Devour gives extra gold; use it every time it is ready.",
      "Pick a neutral creep with a useful spell, such as a stun or aura."
    ],
    "avoid": "Forgetting Devour. It is your farm; keep it on cooldown all the time.",
    "ahead": "Push the lane and kill the enemy support with Infernal Blade.",
    "behind": "Farm the camps near your lane with Devour."
  },
  {
    "title": "Drum, Radiance and Doom",
    "goal": "Drum of Endurance (pros: about 12 minutes) and Radiance (about 19).",
    "loop": "Farm lanes and camps with Radiance and Devour, then join fights with Doom on their key hero.",
    "tips": [
      "Doom stops a hero from casting spells and using items.",
      "Scorched Earth makes you fast to reach fights.",
      "Doom their carry or their best spell caster."
    ],
    "avoid": "Dooming a weak support. Use it on the hero who matters most.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and save Doom to defend."
  },
  {
    "title": "Blink Dagger and Black King Bar",
    "goal": "Blink Dagger and Black King Bar (pros: about 21-26 minutes).",
    "loop": "Blink in, Black King Bar, Doom their key hero, and Scorched Earth the group.",
    "tips": [
      "Doom lasts long enough to win a fight.",
      "Infernal Blade stuns a hero who runs.",
      "Hit buildings after fights with Radiance."
    ],
    "avoid": "Blinking in before your team. Wait until they are close enough to follow you in.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Doom the hero who climbs first."
  },
  {
    "title": "Late game tank",
    "goal": "Heart of Tarrasque (pros: about 36 minutes) to stay alive.",
    "loop": "Walk with your team, Doom their carry, and tank in front.",
    "tips": [
      "Keep buyback gold.",
      "Aghanim's Scepter (pros: about 42 minutes) gives more power."
    ],
    "avoid": "Using Doom on the wrong hero.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Doom their carry."
  }
];

export default timeline;
