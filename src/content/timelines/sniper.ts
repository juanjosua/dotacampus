import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Hold mid from your high ground",
    "goal": "Take every last hit and deny, keep your health high, and push the enemy mid out of experience range when you can.",
    "loop": "Shrapnel the enemy ranged creep when it is low so you never miss it, then right-click from the edge of your range. Headshot knocks back and slows, so trade only when the enemy mid walks up to hit creeps.",
    "tips": [
      "Stand behind your creeps; your long range lets you hit without walking forward.",
      "Keep one Shrapnel charge for when their support comes to gank you.",
      "Power Treads at about 7 minutes is enough; save the rest for your big item."
    ],
    "avoid": "Walking into the river without vision. You have no escape and supports wait there.",
    "ahead": "Push the mid wave under their tower and take the power rune; your range wins every rune fight early.",
    "behind": "Stay on your side of the river and farm the wave at your tower. Ask a support to stay with you for the next rune."
  },
  {
    "title": "Farm near your team, shoot from far",
    "goal": "Finish Aghanim's Scepter (pros: about 15 minutes) and join fights from the back.",
    "loop": "Shrapnel the wave, kill it, then farm the jungle camp closest to that lane. Move with your team when they gather; your damage matters only if you are alive and in range.",
    "tips": [
      "Fight next to towers you own; the enemy must walk through your range to reach you.",
      "Use Take Aim when you are behind your team and safe; it slows you, so never use it to chase.",
      "Assassinate a low hero who runs away, not a full-health one."
    ],
    "avoid": "Farming alone in a far lane. Heroes like Spirit Breaker and Storm Spirit hunt you there.",
    "ahead": "Group with your team and push a tower; enemies who defend walk into your range.",
    "behind": "Farm the safe camps behind your towers, buy a Hurricane Pike to keep jumpers away, and wait for a good fight."
  },
  {
    "title": "Stay at the back of every fight",
    "goal": "Pick up Silver Edge or Hurricane Pike so you can escape, and keep hitting during the whole fight.",
    "loop": "Before a fight, find a spot behind your team where you can see the enemy. Start shooting the closest hero, Shrapnel where they group, and Assassinate whoever runs.",
    "tips": [
      "Watch for jumpers: blink heroes and invisible heroes come for you first.",
      "Hold Silver Edge to escape, or to break a hero's passive in the fight.",
      "Let your frontline start the fight; you follow."
    ],
    "avoid": "Being the first hero the enemy sees. If you are in front, you die before you shoot.",
    "ahead": "Siege high ground from far away. Your range hits their towers and heroes before they can reach you.",
    "behind": "Defend from your high ground and hit them when they climb the ramp. Do not walk out to meet them."
  },
  {
    "title": "Finish the game from range",
    "goal": "Black King Bar (pros: about 34 minutes) so you can stand and shoot through every spell.",
    "loop": "Stay with your team, take the fight around Roshan or a tower, and use Black King Bar when their stuns come.",
    "tips": [
      "Buyback gold matters: one late death can lose the game.",
      "Keep shooting the closest target if the one you want is out of reach.",
      "Think about Hydra's Breath or Eye of Skadi for more damage when your escape items are done."
    ],
    "avoid": "Walking into fog to look for a kill. Late in the game, one stun is enough to kill you.",
    "ahead": "Take Roshan with your team and use the Aegis to push the last towers.",
    "behind": "Wait for the enemy to make a mistake near your base and shoot them as they come up."
  }
];

export default timeline;
