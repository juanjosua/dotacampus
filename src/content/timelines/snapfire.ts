import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Scatterblast lane",
    "goal": "Win the lane with Scatterblast and Firesnap Cookie, and keep your carry's last hits safe.",
    "loop": "Scatterblast the enemy laners from close range, cookie your carry or yourself to stun them, and pull when your carry needs the wave back.",
    "tips": [
      "Scatterblast does more damage and slows at close range, so step in before you cast.",
      "Firesnap Cookie can be fed to an ally: they jump and stun where they land.",
      "Lil' Shredder gives you fast attacks that slow the hero you hit.",
      "Stack the small camp before you pull, so your carry gets more gold."
    ],
    "avoid": "Using Firesnap Cookie to jump into the enemy laners without your carry behind you. You cannot get out fast.",
    "ahead": "Rotate to mid with a cookie gank and push their T1 with your carry.",
    "behind": "Stay behind your carry, cookie them away from danger, and ward the river so you see their ganks."
  },
  {
    "title": "Mortimer Kisses fights",
    "goal": "Use Mortimer Kisses at level 6 from far away and buy Blink Dagger, the most common first big item.",
    "loop": "Join fights from the side, cast Kisses on heroes stuck in place, and Scatterblast anyone who runs past you.",
    "tips": [
      "Mortimer Kisses lands slowly, so aim it at stunned, rooted or slowed heroes.",
      "Kisses leave fire on the ground that burns and slows.",
      "Cookie your ally to save them or to start a fight.",
      "Arcane Boots or Boots of Travel are common boots."
    ],
    "avoid": "Casting Kisses on heroes who are walking freely. They step out of every blob.",
    "ahead": "Help your cores take towers and smoke into their jungle with them.",
    "behind": "Defend towers with Kisses from behind the building, where they cannot reach you."
  },
  {
    "title": "Blink Dagger Kisses",
    "goal": "Blink to a safe spot near the fight, cast Kisses while your team holds them in place, and pick up Black King Bar or Glimmer Cape.",
    "loop": "Hide near the fight, wait for your team's stun, then Kisses the group from a place they cannot see.",
    "tips": [
      "Black King Bar lets you keep casting Kisses when they jump on you.",
      "Glimmer Cape saves you or an ally from magic damage.",
      "Cookie a stuck ally out of danger.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Starting Kisses next to their team. You stand still while you cast and are easy to kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Kisses covers the narrow places they must walk through."
  },
  {
    "title": "Late game fire",
    "goal": "Stay alive and land Kisses on their grouped team in every big fight.",
    "loop": "Stay behind your team, cast Kisses on every group of stuck heroes, and save allies with Cookie.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Shiva's Guard and Refresher Orb are common late items.",
      "Cast Kisses on their high-ground ramp before they walk up.",
      "Lil' Shredder still helps kill buildings fast."
    ],
    "avoid": "Dying before you cast Kisses. Your ultimate is the most important thing you do in a late fight.",
    "ahead": "End the game while their heroes are dead, with Kisses on the defenders.",
    "behind": "Defend high ground from behind your towers and drop Kisses on the ramp as soon as they start walking up."
  }
];

export default timeline;
