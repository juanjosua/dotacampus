import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stroke of Fate lane",
    "goal": "Harass with Stroke of Fate, keep your carry safe, and set up kills with Phantom's Embrace.",
    "loop": "Stroke of Fate hits everything in a line; aim it at the enemy heroes behind their wave. Phantom's Embrace silences and hurts a hero.",
    "tips": [
      "Boots of Speed (pros: about 7 minutes).",
      "Ink Swell on an ally makes them fast and stuns enemies near them.",
      "Soulbind at level 6 links two heroes; your spells hit both."
    ],
    "avoid": "Using all your mana on harass and having none for Phantom's Embrace.",
    "ahead": "Rotate to mid and kill the enemy mid with Soulbind.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Soulbind and ganks",
    "goal": "Arcane Boots (pros: about 15 minutes) so your team has mana.",
    "loop": "Soulbind two heroes who stand close, then Stroke of Fate and Phantom's Embrace both.",
    "tips": [
      "Ink Swell your offlaner before they jump in.",
      "Phantom's Embrace stops when the hero hits the phantom.",
      "Ward the enemy jungle."
    ],
    "avoid": "Soulbinding two heroes who can walk away from each other.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Defend towers and Ink Swell the ally who is caught."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger (pros: about 27 minutes) to place Soulbind well.",
    "loop": "Wait for the fight, blink in, Soulbind two key heroes, and cast all your spells.",
    "tips": [
      "Glimmer Cape (pros: about 30 minutes) keeps you safe.",
      "Ward around Roshan.",
      "Stroke of Fate the group."
    ],
    "avoid": "Blinking in before their stuns are used.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Soulbind them on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Aghanim's Scepter (pros: about 37 minutes) for more control.",
    "loop": "Ward, walk with your team, and Soulbind their key heroes.",
    "tips": [
      "Keep buyback gold.",
      "Ink Swell your carry."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
