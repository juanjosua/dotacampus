import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spirit Lance lane",
    "goal": "Farm the safe lane, harass with Spirit Lance, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Last hit, Spirit Lance the enemy laner when they walk up, and use Doppelganger to dodge spells or ganks.",
    "tips": [
      "Spirit Lance hurts and slows a hero and makes an illusion.",
      "Doppelganger makes you vanish for a moment and appear with illusions.",
      "Juxtapose sometimes makes a new illusion when you attack.",
      "A Wraith Band is common early (pros: about 2 minutes)."
    ],
    "avoid": "Using Doppelganger to farm. It is your escape and your dodge, and you need it for ganks.",
    "ahead": "Push your wave and farm the nearby camps with illusions between waves.",
    "behind": "Farm the wave under your tower and wait for Diffusal Blade before you fight."
  },
  {
    "title": "Diffusal Blade and illusions",
    "goal": "Finish Diffusal Blade (pros: about 17 minutes) and Manta Style (pros: about 19 minutes), and farm with illusions.",
    "loop": "Farm lanes and camps with Juxtapose illusions, push towers when they are far, and pick off lone heroes.",
    "tips": [
      "Diffusal Blade burns mana with every hit, from you and your illusions.",
      "Manta Style makes two more illusions and removes many debuffs.",
      "Spread your illusions to farm many camps.",
      "Ward their jungle before you go in."
    ],
    "avoid": "Fighting heroes with big area damage early. Your illusions die all at once.",
    "ahead": "Take towers with your illusions and farm their jungle when their team defends.",
    "behind": "Farm safe camps near your towers and let your illusions push lanes far away."
  },
  {
    "title": "Illusion army",
    "goal": "Buy Aghanim's Scepter (pros: about 23 minutes) and fight with a full army of illusions.",
    "loop": "Push far lanes with illusions, then join fights, Doppelganger into their team, and let your illusions burn their mana.",
    "tips": [
      "Aghanim's Scepter is the common next item for this hero.",
      "Doppelganger hides you among your illusions so they lose track of you.",
      "Their supports lose all mana fast to your illusions.",
      "Ward around Roshan before your team goes there."
    ],
    "avoid": "Fighting heroes with big area spells when your illusions are few. Bring them in numbers.",
    "ahead": "Take Roshan after a won fight and push high ground with your illusions.",
    "behind": "Push far lanes with illusions so they must split up, and fight only near your towers."
  },
  {
    "title": "Late game illusions",
    "goal": "Win the late game with Eye of Skadi and Heart of Tarrasque, common late items, and an army of illusions.",
    "loop": "Push far lanes with illusions, join fights with Doppelganger, and burn their mana with every hit.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Eye of Skadi slows every hero your illusions hit.",
      "Heart of Tarrasque makes your illusions tankier too.",
      "Doppelganger dodges their biggest spell if you time it well."
    ],
    "avoid": "Being caught without Doppelganger ready. It is your only escape in the late game.",
    "ahead": "End the game while their heroes are dead, with illusions on every building.",
    "behind": "Push far lanes with illusions so they must defend, and fight only when you can."
  }
];

export default timeline;
