import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Katana lane",
    "goal": "Last hit well, trade with Echo Slash, and stay safe with Grappling Claw.",
    "loop": "Hit creeps. Echo Slash a hero standing behind their wave; it hits again after a short delay.",
    "tips": [
      "Falcon Blade and Power Treads (pros: about 7-8 minutes).",
      "Grappling Claw works on trees too; use it to escape.",
      "Kazurai Katana makes your hits burn over time."
    ],
    "avoid": "Clawing onto a hero when their support has a stun ready.",
    "ahead": "Push the tower and kill the support.",
    "behind": "Farm the jungle and wait for Desolator."
  },
  {
    "title": "Desolator and ganks",
    "goal": "Desolator (pros: about 15 minutes) to kill heroes and towers fast.",
    "loop": "Farm, then Claw onto a lone hero, switch to Sai, Talon Toss to silence, and hit.",
    "tips": [
      "Switch Discipline changes your spells; know both sets.",
      "Raven's Veil marks heroes near you.",
      "Falcon Rush lets you jump between targets."
    ],
    "avoid": "Diving with no escape ready.",
    "ahead": "Take towers with Desolator.",
    "behind": "Farm safely and pick off lone supports."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar and Aghanim's Scepter (pros: about 24 minutes).",
    "loop": "Wait for the fight, Claw in, Echo Slash, switch to Sai, and kill their caster.",
    "tips": [
      "Raptor Dance hits everyone around you.",
      "Talon Toss silences a caster.",
      "Fight near trees for Grappling Claw."
    ],
    "avoid": "Using all spells and having no Claw to escape.",
    "ahead": "Take Roshan and push.",
    "behind": "Defend high ground and pick off heroes."
  },
  {
    "title": "Late game assassin",
    "goal": "Keep Black King Bar and both weapons ready for the big fight.",
    "loop": "Fight with your team, kill their weakest hero, and switch weapons for each job.",
    "tips": [
      "Keep buyback gold.",
      "Push buildings after fights.",
      "Silence their key caster first."
    ],
    "avoid": "Getting caught alone.",
    "ahead": "End the game.",
    "behind": "Defend and pick off heroes who walk up first."
  }
];

export default timeline;
