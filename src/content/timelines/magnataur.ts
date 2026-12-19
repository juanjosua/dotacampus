import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Offlane and Shockwave",
    "goal": "Stay alive in a hard lane, take experience, and harass with Shockwave.",
    "loop": "Shockwave the creep wave and the enemy hero at the same time. Empower your own attacks to last hit with cleave when the wave is near you.",
    "tips": [
      "Skewer is your escape; save its mana for when the enemy dives you.",
      "Pros finish Power Treads at about 7 minutes.",
      "Pull the enemy wave into your jungle when you cannot stay in lane."
    ],
    "avoid": "Walking forward alone without Skewer ready. You have no other escape early.",
    "ahead": "Push the lane to their tower and kill the enemy support with Shockwave and your carry.",
    "behind": "Take experience from the wave and farm the camps near your lane."
  },
  {
    "title": "Blink Dagger and Reverse Polarity",
    "goal": "Blink Dagger (pros: about 14 minutes) and look for the first big Reverse Polarity.",
    "loop": "Farm with Mask of Madness and Empower, then blink in when the enemy stands close together. Reverse Polarity, then Skewer them to your team.",
    "tips": [
      "Wait in fog or behind trees; the enemy must not see you before you blink.",
      "Empower your carry before the fight for cleave damage.",
      "Pros buy Mask of Madness at about 11 minutes for fast farm."
    ],
    "avoid": "Blinking in on one hero. Reverse Polarity is worth the most on three or more.",
    "ahead": "Smoke with your team and catch them in their jungle with Blink and Reverse Polarity.",
    "behind": "Farm safely and save Reverse Polarity to defend a tower when they dive."
  },
  {
    "title": "Fight for Roshan",
    "goal": "Black King Bar (pros: about 24 minutes) so you can blink in without being stopped.",
    "loop": "Hide near the pit, wait for the enemy to group, then BKB, blink and Reverse Polarity.",
    "tips": [
      "Aghanim's Scepter at about 26 minutes gives more control in fights.",
      "Skewer a key enemy into your team after the stun.",
      "Use Shockwave on the group while they are stunned."
    ],
    "avoid": "Starting a fight when your team is far away. They cannot follow up your stun.",
    "ahead": "Push high ground after a won fight, and keep Reverse Polarity for their defence.",
    "behind": "Defend high ground; they must walk up a narrow ramp right into Reverse Polarity."
  },
  {
    "title": "Save Reverse Polarity for the deciding fight",
    "goal": "Stay alive and hidden until the fight that decides the game, then catch the enemy's most dangerous heroes.",
    "loop": "Walk near your team but out of sight, watch where the enemy carry stands, and only blink when Reverse Polarity can catch them and two more heroes.",
    "tips": [
      "Refresher Orb (pros: around 40 minutes) gives you a second Reverse Polarity in the same fight.",
      "Linken's Sphere blocks the first spell aimed at you, so they cannot stop your blink.",
      "Harpoon pulls you to a hero who is too far for Blink Dagger."
    ],
    "avoid": "Showing yourself on the map before the fight. They will spread out and your ultimate catches one hero.",
    "ahead": "After one good Reverse Polarity, push the last towers while the enemy is dead.",
    "behind": "Wait in your base for them to group on the ramp, then catch them there."
  }
];

export default timeline;
