import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Impale and Mind Flare lane",
    "goal": "Help your lane with Impale and Mind Flare, and gank other lanes once you have levels.",
    "loop": "Impale the enemy laners when they stand in a line, Mind Flare the one who walks up, and pull the small camp.",
    "tips": [
      "Impale stuns every enemy in a line.",
      "Mind Flare hurts the enemy hero you target.",
      "Spiked Carapace stuns enemies who hit you and blocks the damage.",
      "A Magic Wand is common early (pros: about 12 minutes)."
    ],
    "avoid": "Using Spiked Carapace too early. Wait until they hit you or cast a spell on you.",
    "ahead": "Rotate to mid at level 6 and gank with Vendetta and Impale.",
    "behind": "Stay near your tower and Impale the hero who dives your carry."
  },
  {
    "title": "Vendetta ganks",
    "goal": "Use Vendetta at level 6 to walk unseen to lanes and kill heroes who stand alone.",
    "loop": "Vendetta into a lane, hit the target to start, Impale them, and Mind Flare to finish.",
    "tips": [
      "Vendetta makes you invisible and fast, and your first hit does big damage.",
      "Ward their jungle before you gank so you can find a target.",
      "Spiked Carapace saves you when they turn on you.",
      "Pick a target that cannot see invisible heroes."
    ],
    "avoid": "Ganking a hero who has detection. Vendetta only works when they cannot see you.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Vendetta.",
    "behind": "Defend towers with your team and Impale the divers under your tower."
  },
  {
    "title": "Team fights",
    "goal": "Buy Consecrated Wraps (pros: about 26 minutes) and stun their team with Impale in fights.",
    "loop": "Wait in Vendetta near the fight, Impale their group, and turn on Spiked Carapace when they attack you.",
    "tips": [
      "Impale their group when they stand in a line.",
      "Spiked Carapace stuns every hero who hurts you.",
      "Ward around Roshan before your team goes there.",
      "Aghanim's Scepter is a common item for this hero."
    ],
    "avoid": "Jumping in before your team is close. Your stun is short without follow-up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Impale the group that walks up together."
  },
  {
    "title": "Late game support",
    "goal": "Stun their team with Impale and catch heroes who walk alone with Vendetta.",
    "loop": "Stay invisible near your team, Impale their group, and Spiked Carapace their jumpers.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Blink Dagger is a common late item (pros: about 36 minutes).",
      "Use Vendetta to catch their supports before the fight starts.",
      "Aeon Disk keeps you alive when they jump you."
    ],
    "avoid": "Dying first before you cast Impale. Stay invisible behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Vendetta to reach the ones who buy back.",
    "behind": "Defend your base and Impale the group that walks up the ramp."
  }
];

export default timeline;
