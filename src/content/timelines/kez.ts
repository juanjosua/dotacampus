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
    "avoid": "Clawing onto a hero when their support has a stun ready. You arrive and cannot leave.",
    "ahead": "Push the tower and kill the enemy support when they walk up to harass you.",
    "behind": "Farm the jungle near your tower and wait for Desolator before you fight."
  },
  {
    "title": "Desolator and ganks",
    "goal": "Buy Desolator (pros: about 15 minutes) to kill heroes and towers fast.",
    "loop": "Farm, then Claw onto a lone hero, switch to Sai, Talon Toss to silence, and hit.",
    "tips": [
      "Switch Discipline changes your spells; know both sets.",
      "Raven's Veil marks the enemy heroes near you.",
      "Falcon Rush lets you jump between targets."
    ],
    "avoid": "Diving in with no escape ready. Keep Grappling Claw or Raven's Veil to get out.",
    "ahead": "Take towers with Desolator after every kill, before they can teleport to defend.",
    "behind": "Farm safely near your towers and pick off supports who walk alone to ward."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Buy Black King Bar and Aghanim's Scepter (pros: about 24 minutes), and fight in the middle of them.",
    "loop": "Wait for the fight, Claw in, Echo Slash, switch to Sai, and kill their caster.",
    "tips": [
      "Raptor Dance hits every enemy around you.",
      "Talon Toss silences a caster before they cast.",
      "Fight near trees so you can use Grappling Claw."
    ],
    "avoid": "Using all your spells to go in and having no Claw left to escape.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and pick off heroes who climb the ramp first."
  },
  {
    "title": "Late game assassin",
    "goal": "Keep Black King Bar and both weapons ready for the big fight.",
    "loop": "Fight with your team, kill their weakest hero, and switch weapons for each job.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings right after every won fight.",
      "Silence their key caster first with Talon Toss."
    ],
    "avoid": "Getting caught alone in a side lane. Kez is strong in fights, not against five.",
    "ahead": "End the game while their key heroes are dead, and push their buildings fast.",
    "behind": "Defend your base and pick off heroes who walk up the ramp first."
  }
];

export default timeline;
