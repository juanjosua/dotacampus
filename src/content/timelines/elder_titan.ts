import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Astral Spirit harass",
    "goal": "Harass the enemy laners with Astral Spirit and Echo Stomp, and buy Phase Boots, the common first boots here.",
    "loop": "Send Astral Spirit through the enemy laners, Echo Stomp them when your carry can follow, and pull the small camp.",
    "tips": [
      "Astral Spirit flies through enemies, hurts them, and makes you faster when it comes back.",
      "Echo Stomp puts enemies around you to sleep after a short channel.",
      "Natural Order lowers the armor and magic resistance of enemies near you.",
      "Mask of Madness is a common early item for this hero."
    ],
    "avoid": "Channelling Echo Stomp where they can walk away. Use it when they are stuck or busy.",
    "ahead": "Rotate to mid and gank with Echo Stomp and Astral Spirit while their mid is low.",
    "behind": "Stay near your tower and Echo Stomp the heroes who dive your carry."
  },
  {
    "title": "Earth Splitter fights",
    "goal": "Use Earth Splitter at level 6 to slow and hurt their whole team in a line.",
    "loop": "Fight with your team, Echo Stomp their group, and cast Earth Splitter where they will stand when it lands.",
    "tips": [
      "Earth Splitter cracks the ground, then pulls enemies to the middle, slows them, and hurts them.",
      "Natural Order makes every spell and hit from your team hurt more.",
      "Ward their jungle before you gank so you can find a target.",
      "Cast Earth Splitter a little before they arrive."
    ],
    "avoid": "Casting Earth Splitter where they already stand. It lands after a delay, so aim ahead.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Echo Stomp.",
    "behind": "Defend towers with your team and Earth Splitter the group that dives."
  },
  {
    "title": "Earth Splitter team fights",
    "goal": "Buy Aghanim's Scepter or Solar Crest, common items here, and land Earth Splitter on their whole team.",
    "loop": "Stand near your team, Echo Stomp their group, and Earth Splitter them while Natural Order lowers their armor.",
    "tips": [
      "Natural Order helps your carry kill their heroes faster.",
      "Glimmer Cape keeps you safe while you channel.",
      "Ward around Roshan before your team goes there.",
      "Echo Stomp then Earth Splitter is your main combo."
    ],
    "avoid": "Standing in front of your team. Elder Titan is slow and easy to catch.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Earth Splitter the group that walks up."
  },
  {
    "title": "Late game support",
    "goal": "Slow their whole team with Earth Splitter in every big fight and keep Natural Order on their heroes.",
    "loop": "Stay near your team, Echo Stomp their group when they commit, and Earth Splitter the line they stand on.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Lotus Orb and Force Staff are common late items.",
      "Earth Splitter their high-ground ramp when your team pushes.",
      "Stand close to their team so Natural Order hits them."
    ],
    "avoid": "Dying first before you cast Earth Splitter. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Earth Splitter ready for their buybacks.",
    "behind": "Defend your base and Earth Splitter the group that walks up the ramp."
  }
];

export default timeline;
