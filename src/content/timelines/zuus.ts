import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arc Lightning mid",
    "goal": "Win the mid lane with Arc Lightning and Lightning Bolt, and push the wave fast to check the runes.",
    "loop": "Last hit with Arc Lightning when it also hits the enemy mid, harass them with Lightning Bolt, and take the runes.",
    "tips": [
      "Arc Lightning bounces between nearby enemies, so hit creeps next to the enemy mid.",
      "Lightning Bolt shows the area around the target, even invisible heroes.",
      "Static Field makes your spells take a part of the target's current health.",
      "Arcane Boots are the most common first boots in public games."
    ],
    "avoid": "Using all your mana on the wave. Keep enough for Lightning Bolt when they gank you.",
    "ahead": "Help the side lanes with Thundergod's Wrath at level 6, which hits every enemy hero on the map.",
    "behind": "Farm the wave under your tower with Arc Lightning and wait for level 6."
  },
  {
    "title": "Global damage",
    "goal": "Hit every enemy hero with Thundergod's Wrath when fights happen, and buy Aghanim's Scepter, a common item here.",
    "loop": "Farm with Arc Lightning, join fights near you with Bolt and Heavenly Jump, and Wrath when a fight starts anywhere.",
    "tips": [
      "Thundergod's Wrath hits every enemy hero on the map at once.",
      "Heavenly Jump moves you and slows nearby enemies.",
      "Aghanim's Scepter adds Nimbus, a cloud that strikes enemies.",
      "Phylactery and Kaya and Sange are common items here."
    ],
    "avoid": "Using Wrath when nobody is fighting. Wait until an enemy hero is low.",
    "ahead": "Take towers with your team after every won fight, and use Wrath to finish heroes who run away.",
    "behind": "Farm safely near your towers and use Wrath to help fights that happen far away from you."
  },
  {
    "title": "Spam spells",
    "goal": "Cast spells in every fight from the back, and buy Aether Lens or Refresher Orb, common items here.",
    "loop": "Stand behind your team, Bolt their key hero, Arc everyone, and Wrath when they are low.",
    "tips": [
      "Aether Lens adds cast range so you stay out of reach.",
      "Refresher Orb gives you a second Wrath.",
      "Lightning Bolt shows the area around it, so use it to find invisible heroes.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Standing in front of your team. Zeus has low health and dies quickly when he is caught.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where your spells hit heroes who push too far."
  },
  {
    "title": "Late game lightning",
    "goal": "Stay alive and cast every spell in every big fight, with Wrath to finish heroes who run.",
    "loop": "Hide behind your team, wait for their jumps, then Bolt and Arc them and Wrath to finish.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Octarine Core and Divine Rapier are common late items.",
      "Wrath kills heroes who run away low.",
      "Use Heavenly Jump to get away when their heroes jump on you."
    ],
    "avoid": "Being caught alone while you farm. Their team will hunt you first.",
    "ahead": "End the game while their heroes are dead, and use Wrath to finish anyone who buys back.",
    "behind": "Defend your base with spells from behind your towers, and Wrath when they are hurt from the push."
  }
];

export default timeline;
