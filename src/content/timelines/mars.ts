import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spear of Mars offlane",
    "goal": "Survive the offlane with Bulwark, hit heroes with Spear of Mars, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Hit the enemy laners with God's Rebuke when they are close, Spear them into a tree or wall, and stay near the wave.",
    "tips": [
      "Spear of Mars hits a hero and stuns them if they hit a tree, wall or building.",
      "God's Rebuke hits enemies in front of you and knocks them back.",
      "Bulwark blocks part of the damage from attacks that hit your front.",
      "A Magic Wand is common early (pros: about 5 minutes)."
    ],
    "avoid": "Throwing Spear into the open where there are no trees. It only stuns against a wall.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave, use Bulwark to block their hits, and wait for Arena of Blood."
  },
  {
    "title": "Blink Dagger and Arena of Blood",
    "goal": "Buy Blink Dagger (pros: about 15 minutes) and trap their team in Arena of Blood.",
    "loop": "Blink in, cast Arena of Blood around their team, and Spear them into the Arena wall.",
    "tips": [
      "Arena of Blood makes a wall that enemies cannot cross.",
      "Spear of Mars into the Arena wall stuns the hero it carries.",
      "Ward their jungle before you gank so you can find a target.",
      "God's Rebuke knocks them back into the arena."
    ],
    "avoid": "Casting Arena on one hero when their team is far. Trap a group.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Blink.",
    "behind": "Defend towers with your team and Arena their divers so they are stuck under your tower."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 24 minutes) and stand in the middle of fights.",
    "loop": "Blink in, Black King Bar, Arena their team, and keep hitting them with God's Rebuke.",
    "tips": [
      "Black King Bar stops their stuns while you fight inside the Arena.",
      "Bulwark blocks part of their hits when you face them.",
      "Ward around Roshan before your team goes there.",
      "Spear the hero who tries to run."
    ],
    "avoid": "Going in before your team is close. You are tanky, but you cannot win a fight alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Arena the group that walks up."
  },
  {
    "title": "Late game control",
    "goal": "Trap their team with Arena of Blood in every big fight, and buy Shiva's Guard or Refresher Orb, common late items.",
    "loop": "Stay near your team, Blink in, Arena their group, and Spear the hero who tries to run.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Arena in one fight.",
      "Arena their ramp so they cannot come down.",
      "Eul's Scepter and Aeon Disk keep you alive."
    ],
    "avoid": "Dying first before you cast Arena. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Arena ready for their buybacks.",
    "behind": "Defend your base and Arena the group that walks up the ramp."
  }
];

export default timeline;
