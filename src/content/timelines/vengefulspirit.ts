import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Missile in lane",
    "goal": "Farm the safe lane and use your long attack range and Magic Missile to make every enemy trade cost them more than it costs you.",
    "loop": "Last hit from max range, hit the enemy laner when they walk up for a creep, and Magic Missile them when your support can follow.",
    "tips": [
      "Power Treads and Falcon Blade are the most common first items in public games.",
      "Vengeance Aura gives your nearby allies bonus damage, so lane with your support close.",
      "Magic Missile is your stun: save it for when their support walks in to harass.",
      "Wave of Terror lowers armor and shows the area it passes, so use it to check bushes and win last-hit races."
    ],
    "avoid": "Walking forward to deny a creep when two enemy heroes are not on the map. Venge has low health early and dies to one stun.",
    "ahead": "Push your wave and take the enemy T1 with your support, then farm the jungle on your side while your lane stays pushed.",
    "behind": "Stay under your tower, take the creeps you can, and ask your support to pull. Swap is your escape if they dive you."
  },
  {
    "title": "Swap and fight",
    "goal": "Join your team's fights with Nether Swap at level 6, and keep farming between fights so your item timings do not slip.",
    "loop": "Farm the lane closest to your team, go to fights when your team groups, swap the enemy who stands forward, and Magic Missile them.",
    "tips": [
      "Nether Swap can pull an enemy into your team or move an ally out of danger.",
      "A swapped enemy should die before they can use their escape, so stun them right after.",
      "Aghanim's Scepter is a common item for fights on this hero.",
      "Stand behind your team; your attack range is long enough."
    ],
    "avoid": "Swapping a tanky hero who survives and then fights on your side of the map. Pick a target your team can kill in seconds.",
    "ahead": "Use swaps to pick off heroes near their towers, then take those towers with your team.",
    "behind": "Use Nether Swap to save the ally they jump on, and farm safe lanes until Manta Style or your next big item is done."
  },
  {
    "title": "Manta and fights",
    "goal": "Finish Manta Style and Aghanim's Scepter, common items for this hero, and turn every fight with a swap on their backline.",
    "loop": "Farm with Manta illusions, group with your team before objectives, and look for the enemy support or ranged core to swap in.",
    "tips": [
      "Manta illusions also carry your aura and help farm far lanes safely.",
      "Vengeance Aura works on everyone close to you, so fight next to your cores.",
      "Force Staff and Solar Crest are common items when you want to help your team more.",
      "Wave of Terror before a fight lowers their armor for your whole team."
    ],
    "avoid": "Using Nether Swap first to start a fight on your own. Your team must be close enough to kill the swapped hero.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis, swapping defenders out of their base.",
    "behind": "Defend your towers, swap the enemy who dives too far, and catch heroes who farm alone."
  },
  {
    "title": "Late game swaps",
    "goal": "Stay alive in late fights and pick the right moment to swap their carry into your team.",
    "loop": "Stand behind your team, keep Nether Swap for their carry or a key ally, and keep attacking from range while your aura helps the team.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Swap their carry when their Black King Bar has ended.",
      "Swap an ally out of a stun or a Chronosphere edge to save them.",
      "Butterfly and Black King Bar are common late items."
    ],
    "avoid": "Standing in front of your team. You are the hero they kill first, and your aura is lost when you die.",
    "ahead": "End the game while their carry is dead, and swap any defender who stands too far forward.",
    "behind": "Defend high ground, swap their carry into your team on the ramp, and wait for a mistake."
  }
];

export default timeline;
