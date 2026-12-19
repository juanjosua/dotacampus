import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stun and farm the lane",
    "goal": "Farm the safe lane, stun the enemy laner with Wraithfire Blast, and buy Phase Boots, a common first item here.",
    "loop": "Last hit, Wraithfire Blast the enemy laner who walks up, and hit them while they are stunned.",
    "tips": [
      "Wraithfire Blast stuns a hero and burns them.",
      "Vampiric Spirit heals you from your hits.",
      "Mortal Strike gives you big critical hits.",
      "Armlet of Mordiggian is a common early item."
    ],
    "avoid": "Fighting early without Reincarnation. Your second life only comes at level 6.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Wraithfire Blast.",
    "behind": "Farm the wave under your tower and wait for level 6 and Reincarnation."
  },
  {
    "title": "Farm and join fights",
    "goal": "Farm fast with Radiance or Desolator, common items here, and join fights with your second life ready.",
    "loop": "Farm lanes and camps, join fights near you, and stun their key hero with Wraithfire Blast.",
    "tips": [
      "Reincarnation brings you back to life once when you die.",
      "Blink Dagger helps you reach their key hero.",
      "Ward the jungle so you see their movement.",
      "Keep enough mana for Reincarnation before every fight."
    ],
    "avoid": "Dying with no mana for Reincarnation. It needs mana to work, so watch your mana bar.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle while they defend.",
    "behind": "Farm safe camps near your towers and wait for your items before you fight."
  },
  {
    "title": "Front line in fights",
    "goal": "Stand in front of your team, stun their carry, and take their spells with your two lives.",
    "loop": "Blink in, Wraithfire Blast their carry, hit them hard, and come back with Reincarnation if they kill you.",
    "tips": [
      "Blade Mail sends damage back to their team.",
      "Their team must kill you twice, which wastes their spells.",
      "Ward around Roshan before your team goes there.",
      "Harpoon pulls you to a hero who runs."
    ],
    "avoid": "Fighting with Reincarnation on cooldown. Wait for it before you take a big fight.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and stun the first hero who walks up."
  },
  {
    "title": "Late game with two lives",
    "goal": "Win the late game with Assault Cuirass or Black King Bar, common late items, and your two lives.",
    "loop": "Stand in front of your team, stun their carry, and keep hitting them with Mortal Strike.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Reincarnation and the Aegis give you three lives.",
      "Stun their carry before they hit your team.",
      "Bloodthorn and Nullifier are common late items."
    ],
    "avoid": "Fighting late with Reincarnation on cooldown. Your team needs your second life to win.",
    "ahead": "End the game while their heroes are dead, with Reincarnation ready if they buy back.",
    "behind": "Defend your base and stun the first hero who walks up the ramp."
  }
];

export default timeline;
