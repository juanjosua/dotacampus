import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Astral Spirit harass",
    "goal": "Harass with Astral Spirit, protect your carry, and help your lane win.",
    "loop": "Send Astral Spirit through the enemy heroes and the wave; it comes back and makes you faster.",
    "tips": [
      "Tranquil or Phase Boots are common early.",
      "Echo Stomp knocks enemies out; hitting them wakes them.",
      "Natural Order lowers enemy armor around you."
    ],
    "avoid": "Channeling Echo Stomp in front of enemy stuns. It can be stopped.",
    "ahead": "Rotate to mid with Echo Stomp and Astral Spirit to kill the enemy mid.",
    "behind": "Stay near your tower and harass with the Spirit."
  },
  {
    "title": "Earth Splitter fights",
    "goal": "Earth Splitter at level 6 and wards around the map.",
    "loop": "Ward, send the Spirit to see, then Earth Splitter along the line they walk.",
    "tips": [
      "Earth Splitter breaks after 3 seconds; aim where they will be.",
      "Natural Order makes your team hit harder.",
      "Astral Spirit gives vision."
    ],
    "avoid": "Casting Earth Splitter where they can just walk out before it breaks.",
    "ahead": "Smoke and catch them with Stomp and Splitter.",
    "behind": "Defend towers and cast Earth Splitter on the heroes who dive them."
  },
  {
    "title": "Earth Splitter team fights",
    "goal": "Aghanim's Scepter is a common pick for stronger fights.",
    "loop": "Send the Spirit in first, Echo Stomp both places, then Splitter the group.",
    "tips": [
      "Fight in narrow places; Splitter hits the whole path.",
      "Stand where Natural Order touches their front line.",
      "Glimmer Cape or Force Staff keep you alive."
    ],
    "avoid": "Walking into fog alone to ward. You are slow and die before your team arrives.",
    "ahead": "Take Roshan with your team, then push high ground with Natural Order on their tanks.",
    "behind": "Defend high ground with Splitter on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Keep Earth Splitter ready for the big fight that decides the game.",
    "loop": "Walk with your team, wait for them to group, and Splitter them.",
    "tips": [
      "Natural Order makes their tanks weak.",
      "Stomp heroes who chase your carry.",
      "Ward around Roshan."
    ],
    "avoid": "Dying before you cast Earth Splitter. Stay behind your team until they group.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Splitter them on the ramp."
  }
];

export default timeline;
