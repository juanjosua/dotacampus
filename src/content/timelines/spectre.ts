import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Safe farm",
    "goal": "Farm the safe lane with Spectral Dagger and Dispersion, and buy Power Treads, the common first boots here.",
    "loop": "Last hit, Spectral Dagger the enemy laner who walks up, and stay near your tower when they gank.",
    "tips": [
      "Spectral Dagger slows enemies on its path and lets you walk through anything.",
      "Desolate adds damage when you hit a hero who is alone.",
      "Dispersion sends back part of the damage you take.",
      "Hand of Midas is a common early item for this hero."
    ],
    "avoid": "Fighting early with few items. Spectre is weak before Radiance and loses most early trades.",
    "ahead": "Push your wave and farm the nearby camps between waves, so Radiance comes sooner.",
    "behind": "Farm the wave under your tower and wait for Radiance before you fight."
  },
  {
    "title": "Radiance and Haunt",
    "goal": "Finish Radiance, a common item for this hero, and join fights anywhere with Haunt.",
    "loop": "Farm lanes and camps with Radiance, watch the map, and Haunt into any fight your team starts.",
    "tips": [
      "Haunt sends an illusion to every enemy hero.",
      "Shadow Step lets you jump to one Haunt illusion.",
      "Radiance burns every enemy near you, so camps die as you pass.",
      "Ward the jungle so you see their movement."
    ],
    "avoid": "Using Haunt before your team has started the fight. Wait for their stuns to be used.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle while they defend.",
    "behind": "Farm safe camps near your towers and Haunt into fights only when your team is close."
  },
  {
    "title": "Haunt fights",
    "goal": "Buy Manta Style and Blade Mail, common items here, and join every fight with Haunt.",
    "loop": "Wait for your team to start, Haunt their team, Shadow Step to their carry, and keep hitting with Desolate.",
    "tips": [
      "Blade Mail and Dispersion send damage back to their team.",
      "Manta Style removes many debuffs, such as slows and silences.",
      "Ward around Roshan before your team goes there.",
      "Desolate hurts more on a hero who stands alone."
    ],
    "avoid": "Shadow Stepping into their whole team. Step to a hero standing alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Haunt the heroes who push too far."
  },
  {
    "title": "Late game carry",
    "goal": "Win the late game with big items like Eye of Skadi and Abyssal Blade, common late items.",
    "loop": "Stand in the middle of fights, Haunt their team, and let Dispersion and Radiance hurt them while you hit.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Spectre grows stronger the longer the game goes.",
      "Haunt catches heroes who try to run.",
      "Dispersion hurts more the more they hit you."
    ],
    "avoid": "Being caught alone before your items are done. Wait for your team.",
    "ahead": "End the game while their heroes are dead, with Haunt ready for their buybacks.",
    "behind": "Defend your base and Haunt the heroes who walk up the ramp."
  }
];

export default timeline;
