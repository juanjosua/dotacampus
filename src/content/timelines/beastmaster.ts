import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Boar and Wild Axes offlane",
    "goal": "Take experience, harass with Wild Axes, and let your boar hit the enemy support.",
    "loop": "Send the boar at the hero who last hits; its poison slows them. Throw Wild Axes through the hero and back.",
    "tips": [
      "Arcane or Phase Boots (pros: about 7 minutes).",
      "Wild Axes make the next axe hit harder; aim both through the hero.",
      "Wild Axes cut trees; open a path to a camp to farm it."
    ],
    "avoid": "Sending your boar alone under the enemy tower. It dies and you lose your harass.",
    "ahead": "Push the tower with your boar and take the enemy small camp.",
    "behind": "Farm camps near your lane with Wild Axes."
  },
  {
    "title": "Aghanim's Scepter and pushes",
    "goal": "Aghanim's Scepter (pros: about 15 minutes) for stronger fights.",
    "loop": "Push lanes with your animals, then join fights: raptors root, axes cut, boar slows.",
    "tips": [
      "Your animals give vision; send one to watch the river.",
      "Primal Roar stuns and pushes aside heroes in its path.",
      "Take towers early; Beastmaster is strong now."
    ],
    "avoid": "Waiting to farm items. Your animals are strongest before 25 minutes.",
    "ahead": "Take towers and the enemy jungle with your team.",
    "behind": "Defend towers and Roar the hero who dives."
  },
  {
    "title": "Blink Dagger and Roar",
    "goal": "Blink Dagger and Black King Bar (pros: about 23-25 minutes).",
    "loop": "Hide near the fight, blink in, Primal Roar their key hero, and let your animals hit.",
    "tips": [
      "Roar the carry or main spell caster, not the tank in front.",
      "Black King Bar before Roar if they have stuns ready.",
      "Take Roshan with your animals; you kill it fast."
    ],
    "avoid": "Roaring the hero at the front. The heroes behind still fight.",
    "ahead": "Take Roshan with your animals, then push high ground while the boar slows the defenders.",
    "behind": "Defend high ground and Roar the hero who walks up first."
  },
  {
    "title": "Late game pick off",
    "goal": "Assault Cuirass (pros: about 30 minutes) gives armor and attack speed to you and your animals.",
    "loop": "Walk with your team, wait for the fight, blink and Roar their best hero, then axe the rest.",
    "tips": [
      "Push buildings after fights with your animals.",
      "Raptors root heroes who run; let them hit.",
      "Keep buyback gold."
    ],
    "avoid": "Getting caught alone in a side lane. Your animals are weak late.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and Roar the hero who walks up the ramp first."
  }
];

export default timeline;
