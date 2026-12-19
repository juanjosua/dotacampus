import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Refraction mid",
    "goal": "Win the mid lane with Psi Blades and Refraction, and take control of the runes.",
    "loop": "Last hit and hit the enemy mid through their creeps with Psi Blades, block their harass with Refraction, and check the runes every two minutes.",
    "tips": [
      "Psi Blades hit the unit behind your target, so hit a creep in line with the enemy mid.",
      "Refraction blocks a few hits and gives you bonus damage.",
      "Meld makes you invisible until you move and adds damage and armor reduction to your next hit.",
      "Power Treads and Falcon Blade are the most common first items in public games."
    ],
    "avoid": "Using Refraction to last hit creeps. Their spells and attacks take it away and you have nothing left to block.",
    "ahead": "Gank a side lane with a rune at level 6, then go back mid to keep pushing the wave.",
    "behind": "Farm the wave under your tower and lay Psionic Traps at the runes so you know when they move."
  },
  {
    "title": "Desolator ganks",
    "goal": "Finish Desolator, the most common big item, and kill heroes on the side lanes before they get their items.",
    "loop": "Farm fast with Psi Blades, gank side lanes when you see an enemy alone, and lay Psionic Traps in the jungle for vision.",
    "tips": [
      "Psionic Trap slows and shows enemies; traps work as cheap wards.",
      "Meld and then hit for the bonus damage.",
      "Refraction blocks a lot of early damage: ganks are safe when it is up.",
      "Hurricane Pike gives range and an escape."
    ],
    "avoid": "Jumping a hero who has a dispel or a big area spell ready. They clear Refraction fast.",
    "ahead": "Take their towers with your team and keep traps in their jungle so they cannot farm safely.",
    "behind": "Farm near your towers and wait for Desolator before you gank again."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Finish Black King Bar and Daedalus, common items for this hero, and kill their key hero in every fight.",
    "loop": "Stand at the side of the fight, wait for their stuns, then Meld and jump on their weakest hero.",
    "tips": [
      "Black King Bar stops them from removing Refraction with spells.",
      "Traps around Roshan show you who comes.",
      "Kill the hero who can stun you first.",
      "Psi Blades hit heroes behind your target in fights too."
    ],
    "avoid": "Being the first hero they see. Wait until they use their stuns on someone else.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Farm safely with traps around you and fight only when your team is grouped."
  },
  {
    "title": "End before late",
    "goal": "End the game before their late-game carries finish their best items, because they will outscale you after that.",
    "loop": "Pick off heroes who walk alone, push towers with your team, and keep vision with traps.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Butterfly and Monkey King Bar are common late items.",
      "Traps on the high-ground ramp show who is coming.",
      "Catch their support in the jungle before every big fight, so they fight with four."
    ],
    "avoid": "Waiting too long to end. Carries that farm more get stronger than you in the late game.",
    "ahead": "End the game while their carry is dead, and do not stop to farm once their base is open.",
    "behind": "Defend your base and kill heroes who come up the ramp alone."
  }
];

export default timeline;
