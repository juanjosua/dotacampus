import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Death Pulse mid",
    "goal": "Win the mid lane with Death Pulse, heal yourself as you farm, and push the wave fast.",
    "loop": "Death Pulse the wave when it also hits the enemy mid, and use Ghost Shroud when they try to hit you.",
    "tips": [
      "Death Pulse hurts enemies and heals you and allies near you.",
      "Ghost Shroud makes you immune to attacks but weaker to magic.",
      "Heartstopper Aura hurts every enemy near you over time.",
      "Arcane Boots are the most common first boots in public games."
    ],
    "avoid": "Using Ghost Shroud against a magic damage hero. You take more magic damage while it lasts.",
    "ahead": "Gank a side lane with Reaper's Scythe after level 6, then come back to keep pushing the mid wave.",
    "behind": "Farm the wave under your tower with Death Pulse and wait for Radiance."
  },
  {
    "title": "Radiance farm",
    "goal": "Finish Radiance, a common item for this hero, and farm the whole map fast.",
    "loop": "Farm lanes and camps with Death Pulse and Radiance, and join fights near you with Reaper's Scythe.",
    "tips": [
      "Reaper's Scythe kills a low hero and makes them wait longer to respawn.",
      "Radiance burns every enemy near you, so camps die while you walk past.",
      "Death Pulse heals your team in fights.",
      "Ward your jungle so you see ganks."
    ],
    "avoid": "Using Reaper's Scythe on a full-health hero. It does more damage the less health they have.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle while Radiance burns the camps.",
    "behind": "Farm safely near your towers and wait for Manta Style or Black King Bar before you join big fights."
  },
  {
    "title": "Tank and heal",
    "goal": "Stand in the middle of fights with Black King Bar, heal your team with Death Pulse, and Scythe the hero who gets low.",
    "loop": "Walk into their team with Radiance and Heartstopper Aura burning, Death Pulse every time it is ready, and Scythe the lowest hero.",
    "tips": [
      "Heartstopper Aura hurts every enemy near you over time.",
      "Black King Bar stops their stuns while you walk in.",
      "Ward around Roshan before your team goes there.",
      "Scythe their carry when they drop low; the longer respawn wins the next fight too."
    ],
    "avoid": "Using Ghost Shroud against heroes with big magic damage. You take more magic damage while it lasts.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where your auras hurt them while they push."
  },
  {
    "title": "Late game reaper",
    "goal": "Tank big fights with Heart of Tarrasque or Shiva's Guard, keep your team alive with Death Pulse, and Scythe their key hero.",
    "loop": "Stand in the middle of every fight, heal your team with Death Pulse, and save Reaper's Scythe for their carry.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Heart of Tarrasque and Shiva's Guard are common late items.",
      "Scythe their carry before they can buy back into the fight.",
      "Death Pulse heals every ally near you, so stay close to your team."
    ],
    "avoid": "Dying first before you cast Scythe. Wait for their stuns to be used, then walk in.",
    "ahead": "End the game while their heroes are dead and their carry waits out the longer respawn.",
    "behind": "Defend your base with your auras on the ramp and Scythe the first hero who gets low."
  }
];

export default timeline;
