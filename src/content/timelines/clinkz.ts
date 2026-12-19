import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Burn the lane with Searing Arrows",
    "goal": "Harass the enemy laners with Searing Arrows and last hit until your first items.",
    "loop": "Hit an enemy each time they walk up to a creep, then step back. Death Pact a big creep for health and damage.",
    "tips": [
      "Falcon Blade (pros: about 5 minutes) and Power Treads (about 6) give damage and mana.",
      "Skeleton Walk makes you invisible; it is both your escape and your gank.",
      "Searing Arrows costs mana each shot, so turn it off while you farm creeps."
    ],
    "avoid": "Walking up to the wave when Skeleton Walk is on cooldown. You have no other way out.",
    "ahead": "Walk invisible to mid or the other side lane and kill a hero who stands alone.",
    "behind": "Farm the jungle near your tower with Searing Arrows off and wait for Desolator."
  },
  {
    "title": "Desolator and hunting supports",
    "goal": "Desolator (pros: about 15 minutes), then kill supports who walk alone to ward.",
    "loop": "Farm a wave and a camp, check the minimap for a lone hero, walk to them in Skeleton Walk and Strafe them down.",
    "tips": [
      "Strafe makes you attack very fast for a few seconds; start it when you leave Skeleton Walk.",
      "Desolator takes towers fast too; hit one after every kill.",
      "Supports with a stun or blink are harder; pick heroes with no escape first."
    ],
    "avoid": "Attacking a hero who has a stun ready while you have no Skeleton Walk to run with.",
    "ahead": "Keep ganking. Each dead support means less vision for them and more for you.",
    "behind": "Farm safely and pick only the kills that are near your side of the map."
  },
  {
    "title": "Range and fight angles",
    "goal": "Dragon Lance and Hurricane Pike (pros: about 23-30 minutes) for range and an escape.",
    "loop": "Stay invisible until the fight starts, then come from the side and Strafe the closest weak hero.",
    "tips": [
      "Hurricane Pike pushes a jumper away and lets you hit them as they fly.",
      "Aghanim's Scepter (pros: about 28 minutes) helps you push and fight.",
      "Enemies buy Dust and Sentry Wards against you; watch for them in their items."
    ],
    "avoid": "Being seen before the fight. Clinkz is only strong when the enemy does not know where he is.",
    "ahead": "Take Roshan with your team while you watch for enemies who try to stop it.",
    "behind": "Defend from the side, catch the heroes who chase too far, and walk out again."
  },
  {
    "title": "Burst from the dark",
    "goal": "Black King Bar and Daedalus (pros: about 36 minutes) to kill one hero in seconds.",
    "loop": "Wait in fog near the fight, let your team start it, then Strafe the hero who matters most.",
    "tips": [
      "Black King Bar lets you keep hitting through stuns.",
      "Daedalus gives big critical hits on top of Strafe.",
      "Keep buyback gold; late fights decide the game."
    ],
    "avoid": "Starting fights yourself. Your job is to kill fast once the enemy has used its spells.",
    "ahead": "End the game while their heroes are dead; you take towers faster than anyone.",
    "behind": "Defend high ground from the side and kill heroes who climb it with no vision of you."
  }
];

export default timeline;
