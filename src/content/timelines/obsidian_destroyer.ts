import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arcane Orb mid",
    "goal": "Win mid with Arcane Orb hits, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Last hit, hit the enemy mid with Arcane Orb when they walk up, and keep your mana high with Essence Flux.",
    "tips": [
      "Arcane Orb adds damage based on your mana pool.",
      "Astral Imprisonment hides a hero for a few seconds, ally or enemy.",
      "Essence Flux gives you back mana when you cast spells.",
      "A Magic Wand is a common early item for this hero."
    ],
    "avoid": "Spamming Arcane Orb on creeps with low mana. Keep mana for Astral Imprisonment.",
    "ahead": "Push the mid wave and gank a side lane with Astral Imprisonment after level 6.",
    "behind": "Farm the wave under your tower and save Astral Imprisonment to save yourself."
  },
  {
    "title": "Mana items and fights",
    "goal": "Buy mana items like Witch Blade or Hand of Midas, common items here, and fight with Arcane Orb.",
    "loop": "Farm lanes and camps, join fights near you, Astral their key hero, and hit them with Arcane Orb.",
    "tips": [
      "More mana means more Arcane Orb damage.",
      "Astral an ally to save them from a gank.",
      "Ward their jungle before you gank so you can find a target.",
      "Sanity's Eclipse hits every enemy in a big circle."
    ],
    "avoid": "Standing in front of your team. Outworld Destroyer has little health early.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Farm safe camps near your towers and Astral the first hero who dives."
  },
  {
    "title": "Blink Dagger and Sanity's Eclipse",
    "goal": "Buy Blink Dagger (pros: about 19 minutes) and land Sanity's Eclipse on their whole team.",
    "loop": "Wait for the fight to start, Blink in, cast Sanity's Eclipse on their group, and hit their supports with Arcane Orb.",
    "tips": [
      "Sanity's Eclipse hurts more against heroes with low mana.",
      "Astral yourself to dodge a big spell.",
      "Ward around Roshan before your team goes there.",
      "Hurricane Pike pushes divers away from you (pros: about 25 minutes)."
    ],
    "avoid": "Blinking in before their stuns are used. You die before you cast Eclipse.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Eclipse the group that walks up."
  },
  {
    "title": "Late game mana",
    "goal": "Win long fights with your big mana pool, and buy Aghanim's Scepter or Yasha and Kaya, common late items.",
    "loop": "Stay behind your team, hit their key hero with Arcane Orb, Astral the hero who dives you, and Eclipse their group.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Astral an ally who is about to die.",
      "Arcane Orb kills their low-health supports very fast.",
      "Hurricane Pike keeps divers off you in late fights."
    ],
    "avoid": "Dying first before you cast Sanity's Eclipse. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Eclipse ready for their buybacks.",
    "behind": "Defend your base and Eclipse the group that walks up the ramp."
  }
];

export default timeline;
