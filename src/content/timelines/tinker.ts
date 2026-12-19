import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Laser mid",
    "goal": "Survive the mid lane, farm the wave with Heat-Seeking Missile and Laser, and reach level 6 for Rearm.",
    "loop": "Last hit carefully, Laser the enemy mid when they come to hit you, and push the wave with spells when your mana allows it.",
    "tips": [
      "Laser makes the target miss their attacks for a short time, which wins right-click trades.",
      "Heat-Seeking Missile hits the nearest heroes even when you cannot see them in the fog.",
      "Defense Matrix gives you or an ally a shield and status resistance.",
      "Bottle and early regen keep your mana up for spells."
    ],
    "avoid": "Fighting the enemy mid with your attacks alone. Tinker is weak in a straight fight before Rearm.",
    "ahead": "Push the mid wave fast and farm the jungle between waves with spells and Keen Conveyance.",
    "behind": "Stay under your tower, keep the wave close and use Defense Matrix to stay alive against ganks."
  },
  {
    "title": "Blink and Rearm",
    "goal": "Finish Blink Dagger, the most common first big item, and farm the whole map with Rearm and Keen Conveyance.",
    "loop": "Blink to a camp or wave, clear it with spells, Rearm, and teleport to the next lane with Keen Conveyance.",
    "tips": [
      "Rearm resets your spells and most items, so every cast can be repeated.",
      "Keen Conveyance teleports you to a building or, at higher levels, an allied hero.",
      "Farm with your back to trees so you can blink out.",
      "Aghanim's Scepter is a common item for more damage and farm."
    ],
    "avoid": "Farming in the middle of the map without vision. One stun on Tinker during Rearm is a dead hero.",
    "ahead": "Push every lane with spells to pull their heroes away from your team, and join fights with Laser and Missiles.",
    "behind": "Farm safe lanes near your towers and come to fights only through Keen Conveyance from a safe spot."
  },
  {
    "title": "Fight from the trees",
    "goal": "Hit every fight from a safe distance and buy Black King Bar or Aether Lens, common items for this hero.",
    "loop": "Stand behind trees at long range, Laser their carry, fire Missiles, Rearm and repeat until they run.",
    "tips": [
      "Aether Lens adds cast range so you stay out of reach.",
      "Laser on their right-click carry wins fights for your team.",
      "Keep a TP and Keen Conveyance ready to join fights across the map.",
      "Shiva's Guard and Scythe of Vyse are common late items."
    ],
    "avoid": "Rearming next to their team. The channel is long and any stun cancels it.",
    "ahead": "Push lanes with spells and take objectives when they have to defend in many places.",
    "behind": "Defend your towers by pushing waves from far away and avoid fights you cannot win."
  },
  {
    "title": "Endless spells",
    "goal": "Keep their team busy with pushing waves while your team takes Roshan and towers.",
    "loop": "Push the lanes they leave, join fights from long range, and Rearm only when you are safe.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Pushing a far lane forces them to split up.",
      "Linken's Sphere stops one targeted spell, which is often a stun on you.",
      "Defense Matrix on your carry helps them survive the first jump."
    ],
    "avoid": "Staying in the open while their team hunts you. Keep trees and a teleport out ready.",
    "ahead": "End the game while their heroes are dead or busy defending other lanes.",
    "behind": "Defend your base with spells and push lanes to give your team time."
  }
];

export default timeline;
