import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Grave Chill mid",
    "goal": "Last hit, steal speed with Grave Chill, and harass with Soul Assumption.",
    "loop": "Hit creeps. Grave Chill the enemy mid and blast them with Soul Assumption when it is full.",
    "tips": [
      "Power Treads are the most common first boots.",
      "Gravekeeper's Cloak cuts damage.",
      "Soul Assumption gathers damage around you."
    ],
    "avoid": "Fighting long trades before level 6. You are much stronger once familiars come.",
    "ahead": "Kill the enemy mid and push with familiars.",
    "behind": "Farm the wave near your tower and wait for familiars."
  },
  {
    "title": "Familiar ganks",
    "goal": "Summon Familiars at level 6 and Vladmir's Offering, a common item.",
    "loop": "Fly familiars to lone heroes, Stone Form to stun, and hit.",
    "tips": [
      "Familiars push towers.",
      "Stone Form heals familiars.",
      "Orchid Malevolence silences."
    ],
    "avoid": "Losing familiars to area spells. Keep them away from heroes who clear waves fast.",
    "ahead": "Take towers with familiars after every kill, before they teleport to defend.",
    "behind": "Farm safely near your towers and gank only heroes who walk alone."
  },
  {
    "title": "Push with familiars",
    "goal": "Aghanim's Scepter and Assault Cuirass are common items.",
    "loop": "Push lanes with familiars and fight with your team.",
    "tips": [
      "Familiars take towers fast.",
      "Stun the key hero.",
      "Take Roshan with familiars."
    ],
    "avoid": "Waiting for late game. Push while familiars are strong.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and stun the heroes who climb with Stone Form."
  },
  {
    "title": "Late game stuns",
    "goal": "Scythe of Vyse and Bloodthorn are common late items.",
    "loop": "Stun their key hero with familiars and burst them.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with familiars.",
      "Hex their carry."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with familiars on the ramp."
  }
];

export default timeline;
