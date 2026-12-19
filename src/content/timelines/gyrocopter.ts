import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Rocket Barrage lane",
    "goal": "Last hit and use Rocket Barrage to hurt enemy laners who stand close.",
    "loop": "Last hit with right clicks. When an enemy walks near you, Rocket Barrage and keep hitting; Homing Missile stuns a hero who tries to run.",
    "tips": [
      "Falcon Blade and Power Treads (pros: about 7 minutes).",
      "Rocket Barrage hits units near you, so walk away from creeps to hit only heroes.",
      "Ask your support to stun so you can follow with Rocket Barrage."
    ],
    "avoid": "Using all your mana on harass. Keep enough for Homing Missile to escape a gank.",
    "ahead": "Push the lane and help kill the enemy support with Rocket Barrage.",
    "behind": "Farm the jungle near your tower and wait for Flak Cannon to clear camps."
  },
  {
    "title": "Flak Cannon farm and early fights",
    "goal": "Your first big item (Dragon Lance, Sange and Yasha or Mjollnir, pros: about 14-16 minutes).",
    "loop": "Flak Cannon makes your attacks hit everyone nearby; use it on waves, camps and grouped heroes.",
    "tips": [
      "Call Down slows and damages a group; cast it where they will walk.",
      "Gyrocopter is good early in fights; join your team at towers.",
      "Farm two camps together with Flak Cannon."
    ],
    "avoid": "Farming alone with no vision when the enemy is grouped. They will find and kill you.",
    "ahead": "Fight for towers with Flak Cannon and Call Down after every won fight.",
    "behind": "Farm with Flak Cannon on and join fights near your towers with your team."
  },
  {
    "title": "Black King Bar and team fights",
    "goal": "Black King Bar (pros: about 24 minutes) so you can hit through stuns.",
    "loop": "Stand at the back, Black King Bar, Flak Cannon and hit the group. Call Down where they stand.",
    "tips": [
      "Aghanim's Scepter (about 20 minutes) adds more damage in fights.",
      "Hit the hero in the middle of the group so Flak Cannon hits everyone.",
      "Homing Missile can stop a hero who runs at your support."
    ],
    "avoid": "Using Black King Bar before the enemy shows its spells. Wait for their first stun.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground with Flak Cannon on the ramp and hit everyone who climbs it."
  },
  {
    "title": "Late game damage",
    "goal": "Monkey King Bar or Manta Style (pros: about 19-25 minutes) and more damage items.",
    "loop": "Fight with your team, Flak Cannon in the middle, and finish low heroes with Rocket Barrage.",
    "tips": [
      "Satanic or Butterfly help you live longer in long fights.",
      "Keep buyback gold; one death late can lose the game.",
      "Push lanes with Flak Cannon when your team is grouped."
    ],
    "avoid": "Walking first into fog. Stay behind your front line and hit what they show.",
    "ahead": "Push the last towers with your team while Flak Cannon clears the waves in front.",
    "behind": "Defend your base and turn the fight when they climb the ramp."
  }
];

export default timeline;
