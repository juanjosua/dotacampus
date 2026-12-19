import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Firestorm in the offlane",
    "goal": "Take experience, push the wave with Firestorm, and stay alive with your big health.",
    "loop": "Firestorm the wave so it burns the enemy heroes behind it. Pit of Malice a hero who walks up to last hit.",
    "tips": [
      "Power Treads is a common early item (pros: about 9 minutes).",
      "Atrophy Aura lowers the damage of enemies near you, even in lane.",
      "Firestorm pushes the wave fast; push and pull it back into your jungle when the lane goes badly."
    ],
    "avoid": "Using all your mana on the wave and having none for Pit of Malice when they gank you.",
    "ahead": "Push the tower with Firestorm and kill the support with Pit of Malice.",
    "behind": "Farm the camps near your lane with Firestorm and stay close to your tower."
  },
  {
    "title": "Harpoon and the first gate",
    "goal": "Harpoon (pros: about 17 minutes) and Fiend's Gate fights across the map.",
    "loop": "Farm lanes with Firestorm, then open Fiend's Gate when your team needs to reach a fight fast.",
    "tips": [
      "Fiend's Gate needs your team to channel; open it a few seconds before the fight.",
      "Pit of Malice roots again every few seconds if they stay inside.",
      "Harpoon pulls you to a hero who runs from the pit."
    ],
    "avoid": "Opening the gate to a fight that is already lost. You bring your team to their death.",
    "ahead": "Gate your team with Fiend's Gate into a smoke gank in the enemy jungle.",
    "behind": "Defend towers with your team, Pit of Malice the divers, and Firestorm their creeps."
  },
  {
    "title": "Black King Bar and front line",
    "goal": "Black King Bar and Aghanim's Scepter (pros: about 23-24 minutes) so you can stand in fights.",
    "loop": "Walk in front, Pit of Malice the group, Firestorm the rooted heroes, and hit the weakest one.",
    "tips": [
      "Atrophy Aura gives you damage when enemies die near you.",
      "Fight in narrow places; the pit covers the whole path.",
      "Firestorm hits buildings too; use it to push with your team."
    ],
    "avoid": "Starting a fight far from your team. You are tough, but you do little damage alone.",
    "ahead": "Take Roshan after a won fight and push high ground with Firestorm on the towers.",
    "behind": "Defend high ground with Pit of Malice on the narrow ramp where they must walk."
  },
  {
    "title": "Late game tank",
    "goal": "Heart of Tarrasque (pros: about 32 minutes) to stay alive in long fights.",
    "loop": "Stand in front of your carry, Pit the heroes who dive them, and gate your team to every fight.",
    "tips": [
      "Keep buyback gold; your gate brings your team back fast.",
      "Firestorm the creep waves before a high ground push.",
      "Atrophy Aura hurts their carry most in long fights."
    ],
    "avoid": "Using the gate alone to split push. Its main job is moving your team.",
    "ahead": "End the game with your team through the gate while their heroes are dead.",
    "behind": "Defend your base and root them on the ramp with Pit of Malice."
  }
];

export default timeline;
