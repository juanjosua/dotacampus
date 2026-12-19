import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Purification offlane",
    "goal": "Survive the offlane, keep the enemy carry's farm low, and make every trade go your way with Purification heals.",
    "loop": "Hit the enemy carry when they go for creeps, Purification yourself or your support when enemies stand close, and stay near the wave.",
    "tips": [
      "Purification heals the target and hurts every enemy around them.",
      "Hammer of Purity adds damage to your attacks and slows.",
      "Repel makes an ally immune to most debuffs for a short time.",
      "Phase Boots are the first boots pros buy on this role (pros: about 7 minutes)."
    ],
    "avoid": "Using Purification only for damage. Your heal is what keeps you and your support alive in the lane.",
    "ahead": "Push the wave into their tower, take the T1 with your support, and move to the jungle to keep their carry poor.",
    "behind": "Stay near the wave, take experience, and heal yourself with Purification instead of trading."
  },
  {
    "title": "Armlet and team saves",
    "goal": "Join fights with your team, save allies with Guardian Angel and Repel, and keep farming toward your next item.",
    "loop": "Stay with your team, use Repel on the ally they stun, Purification the hero they hit, and Guardian Angel when they jump on your cores.",
    "tips": [
      "Guardian Angel makes allies immune to physical damage for a few seconds.",
      "Repel removes a stun on an ally and protects them for its duration.",
      "Harpoon is the pro item before Blink Dagger (pros: about 20 minutes).",
      "Armlet of Mordiggian is a common item for damage and health."
    ],
    "avoid": "Using Guardian Angel too early. Wait until their carry starts hitting your team.",
    "ahead": "Take their towers with your team after every won fight, and push with Guardian Angel ready.",
    "behind": "Defend your towers with your team and save Guardian Angel for the moment they dive under the building."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink into fights with Guardian Angel and Repel ready (pros: about 24 minutes for Blink Dagger), and keep your cores alive.",
    "loop": "Smoke with your team, blink in when the fight starts, Guardian Angel your team, and heal the one they focus.",
    "tips": [
      "Blink Dagger lets you reach your cores in time.",
      "Black King Bar comes next (pros: about 29 minutes) so you are not stunned before you cast.",
      "Ward before Roshan and fight in narrow places.",
      "Purification on an ally in the middle of their team hurts everyone around."
    ],
    "avoid": "Blinking in before your team. You save no one if you are stunned first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and keep Guardian Angel for their big jump."
  },
  {
    "title": "Late game protector",
    "goal": "Keep your cores alive in long fights with Guardian Angel and Repel, and stay alive yourself with Black King Bar.",
    "loop": "Stay near your carry, Repel them when they are stunned, Guardian Angel when their right-click carry hits, and heal who is low.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Sange and Yasha and Sabatons are common late items.",
      "Guardian Angel stops physical damage, not magic damage.",
      "Repel before their stun lands, not after."
    ],
    "avoid": "Dying first before you cast your saves. Their team will try to kill you before your carry.",
    "ahead": "End the game while their heroes are dead, with Guardian Angel ready for their buyback.",
    "behind": "Defend your base with Guardian Angel and Repel ready, and wait for them to make a mistake on the ramp."
  }
];

export default timeline;
