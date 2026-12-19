import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Grave Chill mid",
    "goal": "Win the mid lane with Grave Chill and Soul Assumption, and take the runes.",
    "loop": "Last hit, Grave Chill the enemy mid to steal their speed, and fire Soul Assumption when it has enough charges.",
    "tips": [
      "Grave Chill takes attack and move speed from the target and gives it to you.",
      "Soul Assumption gets stronger as damage happens near you.",
      "Gravekeeper's Cloak blocks part of the damage you take.",
      "Power Treads are the most common first boots in public games."
    ],
    "avoid": "Taking hits from creeps for no reason. Cloak layers break and you lose your armor against heroes.",
    "ahead": "Gank a side lane with your Familiars after level 6, then come back to mid.",
    "behind": "Farm the wave under your tower, deny what you can, and wait for level 6 before you try to fight."
  },
  {
    "title": "Familiar ganks",
    "goal": "Summon Familiars at level 6 and gank with stuns, and buy Vladmir's Offering, a common item for this hero.",
    "loop": "Send Familiars to a side lane, stun a hero with Stone Form, follow with Soul Assumption, and kill them.",
    "tips": [
      "Stone Form stuns enemies near the Familiar and heals it.",
      "Familiars hit towers hard, so send them to any lane the enemy leaves alone.",
      "Vladmir's Offering gives your Familiars and team lifesteal.",
      "Orchid Malevolence is a common item that silences a hero before your stuns land."
    ],
    "avoid": "Losing your Familiars. Each one dead gives the enemy gold and costs you damage.",
    "ahead": "Push towers with your Familiars while you farm, and take their jungle camps when their heroes are elsewhere.",
    "behind": "Defend towers with Familiars in Stone Form near the building, and wait for your next item before ganking again."
  },
  {
    "title": "Push and fight",
    "goal": "Push towers with Familiars and buy Aghanim's Scepter or Assault Cuirass, common items for this hero, to fight as a group.",
    "loop": "Send Familiars to push a lane, join your team's fights with Stone Form and Soul Assumption, and take objectives after each win.",
    "tips": [
      "Assault Cuirass gives armor to your team and your Familiars.",
      "Save one Stone Form for their carry when they jump in.",
      "Familiars give vision, so use them to scout Roshan before you go.",
      "Pipe of Insight is a common item against magic-heavy teams."
    ],
    "avoid": "Starting a fight with Familiars that are low on health. Let them rest in Stone Form first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis and your Familiars on the buildings.",
    "behind": "Farm safely and defend towers with Familiars, so their team cannot take buildings for free."
  },
  {
    "title": "Late game Familiars",
    "goal": "Keep pressure on every lane with Familiars and stun their key hero in every big fight.",
    "loop": "Push the lanes they leave with Familiars, join fights from behind your team, and stun their carry with Stone Form.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse and Bloodthorn are common late items.",
      "Put a Familiar on their high-ground ramp to see who defends.",
      "Familiars pushing a far lane force their team to split."
    ],
    "avoid": "Being caught alone without Familiars. Visage alone dies quickly to a jump.",
    "ahead": "End the game while their heroes are dead, with Familiars hitting the buildings.",
    "behind": "Defend your base with Familiars on the ramp and stun the first hero who comes up."
  }
];

export default timeline;
