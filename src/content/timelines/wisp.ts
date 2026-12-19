import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tether lane",
    "goal": "Tether your carry and keep them healthy in lane.",
    "loop": "Tether your carry, heal them with regen, and hit enemies with Spirits.",
    "tips": [
      "Tether shares heals.",
      "Tether slows enemies who cross the link.",
      "Spirits hurt enemies they touch."
    ],
    "avoid": "Tethering into a fight your carry cannot win.",
    "ahead": "Relocate to mid with your carry to gank.",
    "behind": "Stay tethered and pull waves for your carry."
  },
  {
    "title": "Relocate ganks",
    "goal": "Relocate at level 6 to gank anywhere with your ally.",
    "loop": "Tether your core, Relocate to a lone hero, kill them, and return.",
    "tips": [
      "Relocate brings you back after a few seconds.",
      "Overcharge gives attack speed.",
      "Helm of the Dominator is common."
    ],
    "avoid": "Relocating into five heroes. Check the map for missing enemies first.",
    "ahead": "Take towers with your ally after every gank, then Relocate home.",
    "behind": "Defend towers by Relocating your tethered core to the lane under attack."
  },
  {
    "title": "Tethered fights",
    "goal": "Aghanim's Scepter and Mekansm are common items for long fights.",
    "loop": "Tether your core, Overcharge, and keep them alive in fights.",
    "tips": [
      "Black King Bar is common.",
      "Stay behind your core.",
      "Take Roshan with your team."
    ],
    "avoid": "Breaking Tether in the middle of the fight.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground tethered to your core, healing them through the push."
  },
  {
    "title": "Late game link",
    "goal": "Keep your core alive in every big fight.",
    "loop": "Tether your core, Overcharge, and Relocate to save or join fights.",
    "tips": [
      "Keep buyback gold if you can.",
      "Shiva's Guard is common.",
      "Relocate to save allies."
    ],
    "avoid": "Dying first. Without you, your core dies next.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base tethered to your core, and Relocate to save allies."
  }
];

export default timeline;
