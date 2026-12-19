import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Overpower in lane",
    "goal": "Farm the safe lane with Overpower last hits, win short trades with Fury Swipes, and buy Phase Boots (pros: about 6 minutes).",
    "loop": "Use Overpower to take last hits fast, hit the enemy laner when your support slows them, and farm the small camp when the wave is far.",
    "tips": [
      "Fury Swipes adds damage every time you hit the same target, so long trades favour you.",
      "Overpower gives you a few very fast attacks.",
      "Earthshock slows every enemy around you, which helps you stay on a target.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Chasing heroes past the river early. Ursa is melee and slow without items, and a stun ends your chase.",
    "ahead": "Push your wave and start the jungle early, then look at Roshan once Battle Fury is done.",
    "behind": "Farm the wave under your tower and the nearby camps, and wait for Battle Fury before you fight."
  },
  {
    "title": "Battle Fury and Roshan",
    "goal": "Finish Battle Fury (pros: about 14 minutes) and Blink Dagger (pros: about 18 minutes), and take Roshan early.",
    "loop": "Farm camps and lanes fast with Battle Fury, Blink onto heroes who stand alone, and take Roshan when their team is far.",
    "tips": [
      "Ursa can kill Roshan early because Fury Swipes keeps stacking on him.",
      "Blink, Earthshock and Overpower kill supports in seconds.",
      "Enrage makes you take much less damage for a few seconds.",
      "Ward around Roshan before you go in."
    ],
    "avoid": "Starting Roshan with no ward near the pit. Their team can trap you inside and you lose everything.",
    "ahead": "Take Roshan, then push towers with the Aegis and your team before their carry catches up.",
    "behind": "Farm safe camps and pick off heroes who walk alone with Blink."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Buy Black King Bar (pros: about 27 minutes) and kill their key hero in every fight.",
    "loop": "Wait for your team to start the fight, Blink onto their carry or support, Black King Bar, Enrage, and keep hitting the same target.",
    "tips": [
      "Black King Bar stops their stuns while you keep hitting one hero.",
      "Stay on one target so Fury Swipes keeps stacking.",
      "Use Enrage when their damage starts to land on you, not before.",
      "Ward around Roshan and fight near the pit, where Ursa is strong."
    ],
    "avoid": "Switching targets in a fight. Fury Swipes resets and your damage drops.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Farm safe camps and fight only when Black King Bar and Enrage are both ready to use."
  },
  {
    "title": "End before late",
    "goal": "End the game with Abyssal Blade (pros: about 31 minutes) before their late carries finish their best items.",
    "loop": "Pick off heroes who walk alone, take Roshan every time it is up, and push towers with your team right after.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Abyssal Blade stuns through many escapes and saves.",
      "Kill their supports first; they hold the saves for their carry.",
      "Take Roshan as often as you can so you always fight with the Aegis."
    ],
    "avoid": "Waiting too long to end. Ursa's damage falls behind once their carries have six items.",
    "ahead": "End the game while their heroes are dead, and do not stop to farm once their base is open.",
    "behind": "Defend your base, catch the first hero who walks up alone, and take Roshan when they are away."
  }
];

export default timeline;
