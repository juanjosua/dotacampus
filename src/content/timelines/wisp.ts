import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tether lane",
    "goal": "Keep your lane partner alive with Tether and Overcharge, and win trades by healing as you fight.",
    "loop": "Tether your carry, harass with Spirits when the enemy laners walk in, and pull creeps when your lane needs it.",
    "tips": [
      "Tether shares heals and slows enemies you pass through.",
      "Overcharge gives your Tethered ally attack speed and damage reduction.",
      "Spirits explode on heroes: move them in and out to hit.",
      "Helm of the Dominator is a common first item to control a creep."
    ],
    "avoid": "Breaking the Tether by walking far from your carry. The link breaks if you go too far.",
    "ahead": "Relocate with your carry to gank mid or the other side lane at level 6.",
    "behind": "Stay Tethered to your carry and help them farm safely under the tower."
  },
  {
    "title": "Relocate ganks",
    "goal": "Use Relocate at level 6 to bring your carry into any fight, and buy Aghanim's Scepter, a common item here.",
    "loop": "Tether your core, Relocate into a lane where an enemy is alone, kill them, and return before Relocate ends.",
    "tips": [
      "Relocate takes you and your Tethered ally anywhere on the map after a short delay.",
      "You return to the start after a few seconds unless you cancel.",
      "Turn on Overcharge just before you land so your ally hits harder at once.",
      "Keep the Tether when you land so your ally gets the heal."
    ],
    "avoid": "Relocating into a fight where your ally will die. Look before you go.",
    "ahead": "Take towers with your team after every won fight, and Tether your carry while they hit the building.",
    "behind": "Defend towers with your team, and keep Relocate ready to save a hero who is caught alone on the map."
  },
  {
    "title": "Tethered fights",
    "goal": "Keep your best core alive in every fight with Tether, Overcharge and items like Mekansm or Black King Bar.",
    "loop": "Stay Tethered to your carry, heal them with every heal you get, and Relocate to save a hero who is caught.",
    "tips": [
      "Every heal you take is shared with your Tethered ally.",
      "Spirits hurt every hero they touch, so move them in and out of the group.",
      "Ward before Roshan and fight near trees.",
      "Black King Bar keeps you safe while you Tether."
    ],
    "avoid": "Tethering a hero who is about to die. Switch to someone you can still save.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Relocate can take you and your ally back home if the fight goes badly."
  },
  {
    "title": "Late game link",
    "goal": "Keep your carry alive in long fights with Tether and Overcharge, and stay hidden until the fight starts.",
    "loop": "Tether your carry, keep them healthy, and Relocate in when they are caught or a fight starts across the map.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Shiva's Guard and Mjollnir are common late items.",
      "Tether a different ally if your carry dies.",
      "Relocate to save allies who are caught far away from your team."
    ],
    "avoid": "Dying first in a fight. Without your heal, your carry dies too.",
    "ahead": "End the game while their heroes are dead, and keep your Tethered carry at full health as they push.",
    "behind": "Defend your base, keep your carry alive with Tether, and Relocate to save allies caught outside."
  }
];

export default timeline;
