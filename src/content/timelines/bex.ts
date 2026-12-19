import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Madness in lane",
    "goal": "Win the lane with your carry by stacking Madness on the enemy laners and punishing them under your tower.",
    "loop": "Hit the enemy laners whenever they come for last hits, root them with Cosmic Horrors when your carry is close, and keep Eldritch Grasp ready for a dive.",
    "tips": [
      "Every attack adds Madness, so trading hits early pays off once they reach 100.",
      "Eldritch Grasp can be cast on your tower: save it for when they dive.",
      "Madness fades after a few seconds without new stacks, so keep hitting the same hero.",
      "Stack and pull a camp while you wait for the wave."
    ],
    "avoid": "Spending Cosmic Horrors on the creep wave. It is your only root and the lane is won by landing it on a hero.",
    "ahead": "Rotate to mid at level 6 with The Howling Mass. Roll in through the trees and swallow the enemy mid for your mid player.",
    "behind": "Stand behind your tower and keep Eldritch Grasp for the tower. Ward the river so your carry sees the next dive."
  },
  {
    "title": "Roll into fights",
    "goal": "Use The Howling Mass to start fights from angles the enemy does not watch, and buy Blink Dagger or Force Staff, which are common first big items.",
    "loop": "Smoke with your cores, roll in through the trees, swallow the hero who tries to run, and Shriek the rest while they are rooted.",
    "tips": [
      "The Howling Mass rolls through trees and cliffs, so the jungle is your road.",
      "You can cast your other spells while rolling.",
      "Engorge spits heroes out in the way you travel: roll towards your team before you spit.",
      "Keep deep wards up around their jungle."
    ],
    "avoid": "Channelling Shriek of Shuggoth in the open when an enemy with a stun can reach you. A cancelled Shriek wastes your best damage.",
    "ahead": "Take their outer towers with your team after every won fight, and ward their jungle so they cannot farm safely.",
    "behind": "Defend towers with Eldritch Grasp on the building they hit. Pull them in and fight under your own tower."
  },
  {
    "title": "Drive their team mad",
    "goal": "Get Madness on as many enemies as you can in every fight, so they hit each other, and pick up Aghanim's Scepter or Glimmer Cape.",
    "loop": "Root the group with Cosmic Horrors, Shriek the cone where most heroes stand, and keep hitting the most maddened target.",
    "tips": [
      "Maddened heroes attack the nearest ally, so groups take the most damage.",
      "A strong dispel clears Madness; watch for it and switch targets.",
      "Scepter's tendril goes after the most maddened enemy first.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Shrieking a single hero while their team stands elsewhere. Wait for a group or a narrow choke.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only in narrow places near your towers, where Shriek covers the whole choke."
  },
  {
    "title": "Late game fights",
    "goal": "Keep starting fights, land Madness on their carry and stay alive with Glimmer Cape, Force Staff or Black King Bar.",
    "loop": "Stay hidden until they group, roll in with The Howling Mass, and swallow their carry so your team can fight four against five.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Swallowed heroes are out of the fight for two seconds, so time it with your team's spells.",
      "Eldritch Grasp on an ally pulls in the enemies who jump on them.",
      "Smoke before every Roshan or high-ground fight."
    ],
    "avoid": "Being the first hero they see. Their whole team targets you and the fight starts without your spells.",
    "ahead": "End the game while their carry is dead, push with your Cosmic Horrors on the buildings.",
    "behind": "Defend the high-ground ramp with Shriek and Grasp, and wait for their mistake."
  }
];

export default timeline;
