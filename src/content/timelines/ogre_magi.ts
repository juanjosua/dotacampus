import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fireblast in lane",
    "goal": "Stun enemies with Fireblast and let your carry farm safely.",
    "loop": "Fireblast an enemy who walks up, Ignite them, and stand close to your carry.",
    "tips": [
      "Phase Boots are the most common first item.",
      "You have lots of health; stand in front.",
      "Bloodlust your carry before they trade."
    ],
    "avoid": "Using Fireblast when no ally can follow up.",
    "ahead": "Rotate to mid and stun the enemy mid.",
    "behind": "Stay near your tower, pull waves, and stun the hero who dives your carry."
  },
  {
    "title": "Hand of Midas and ganks",
    "goal": "Hand of Midas is common to grow faster.",
    "loop": "Gank with your mid or carry, Fireblast and Ignite the target.",
    "tips": [
      "Multicast can stun several times.",
      "Bloodlust makes allies faster.",
      "Midas multicasts for more gold."
    ],
    "avoid": "Walking into fog alone. Even with lots of health, five heroes kill you.",
    "ahead": "Take towers with your team after every gank you win.",
    "behind": "Defend towers and save allies by stunning the hero who dives them."
  },
  {
    "title": "Blink Dagger stuns",
    "goal": "Blink Dagger and Aghanim's Scepter are common items.",
    "loop": "Blink in, Fireblast their key hero, and Ignite the group.",
    "tips": [
      "Bloodlust your carry before the fight.",
      "Glimmer Cape saves an ally.",
      "Stand in front; you are tough."
    ],
    "avoid": "Blinking in alone before your team is close enough to follow.",
    "ahead": "Take Roshan with your team, then push high ground with Bloodlust on your carry.",
    "behind": "Defend high ground with stuns on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Scythe of Vyse and Black King Bar are common late items.",
    "loop": "Bloodlust your carry, stun their key hero, and stay alive.",
    "tips": [
      "Keep buyback gold if you can.",
      "Ward before fights.",
      "Hex their carry."
    ],
    "avoid": "Dying first before you cast your stun. Wait until they show themselves.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with stuns on the ramp."
  }
];

export default timeline;
