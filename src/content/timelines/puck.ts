import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Illusory Orb mid",
    "goal": "Win the mid lane with Illusory Orb harass, and buy Power Treads (pros: about 8 minutes).",
    "loop": "Last hit, Illusory Orb the wave and the enemy mid, and Phase Shift away from their spells.",
    "tips": [
      "Illusory Orb hurts enemies on its path; Ethereal Jaunt teleports you to it.",
      "Waning Rift moves you a short way and silences enemies around you.",
      "Phase Shift makes you vanish for a moment and dodge spells.",
      "A Bottle is common early (pros: about 2 minutes)."
    ],
    "avoid": "Using Orb and Jaunt to chase in lane. Keep Jaunt as your escape from ganks.",
    "ahead": "Gank a side lane with Waning Rift after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and Phase Shift every spell they cast."
  },
  {
    "title": "Witch Blade and Blink Dagger",
    "goal": "Buy Witch Blade (pros: about 14 minutes) and Blink Dagger (pros: about 18 minutes), and gank side lanes.",
    "loop": "Farm, Blink to a hero, Waning Rift, hit them, and Jaunt away if they turn on you.",
    "tips": [
      "Witch Blade adds damage and slows the hero you hit.",
      "Blink and Waning Rift silence before they can react.",
      "Ward their jungle before you gank so you can find a target.",
      "Phase Shift dodges spells that are already flying at you."
    ],
    "avoid": "Diving without Orb and Jaunt ready. You have no way out once they stun you.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk too far."
  },
  {
    "title": "Fights and Dream Coil",
    "goal": "Start fights with Dream Coil, and buy Aghanim's Shard (pros: about 23 minutes).",
    "loop": "Blink into their group, Dream Coil them, Waning Rift to silence them, and Jaunt out with Illusory Orb.",
    "tips": [
      "Dream Coil ties enemies to one spot and stuns them if they move too far.",
      "Phase Shift can dodge their stuns if you time it well.",
      "Ward around Roshan before your team goes there.",
      "Waning Rift silences their team so they cannot answer."
    ],
    "avoid": "Blinking in before your team is in range. Coil holds them only if your team hits them.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Dream Coil the group that walks up together."
  },
  {
    "title": "Late game control",
    "goal": "Win the late fights with Dream Coil and Waning Rift, and buy Parasma (pros: about 28 minutes) or Octarine Core.",
    "loop": "Stay hidden near the fight, Blink in when they group, Dream Coil them, and Jaunt out with Illusory Orb.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Linken's Sphere and Aeon Disk keep you alive late.",
      "Dream Coil their group on the high-ground ramp.",
      "Keep Orb and Jaunt for your escape after Coil."
    ],
    "avoid": "Dying first before you cast Dream Coil. Stay hidden until their team commits.",
    "ahead": "End the game while their heroes are dead, with Dream Coil ready for their buybacks.",
    "behind": "Defend your base and Dream Coil the group that walks up the ramp."
  }
];

export default timeline;
