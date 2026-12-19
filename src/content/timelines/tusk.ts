import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Ice Shards and Snowball roams",
    "goal": "Help your lane with Ice Shards and Tag Team, and roam with Snowball, and buy Tranquil Boots (pros: about 9 minutes).",
    "loop": "Ice Shards behind the enemy laner to block their path, hit them with Tag Team, and roll to other lanes with Snowball.",
    "tips": [
      "Ice Shards makes a wall of ice that blocks enemies.",
      "Snowball rolls you and your allies to a hero and stuns them.",
      "Tag Team slows and hurts enemies your team hits.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Blocking your own team with Ice Shards. Aim it behind their hero.",
    "ahead": "Rotate to mid at level 6 and gank with Snowball and Walrus Punch.",
    "behind": "Stay near your tower and Ice Shards the hero who dives your carry."
  },
  {
    "title": "Blink Dagger and ganks",
    "goal": "Buy Blink Dagger (pros: about 20 minutes) and gank heroes with Snowball and Walrus Punch.",
    "loop": "Smoke with your team, Blink to a hero, Ice Shards behind them, and Walrus Punch them into the air.",
    "tips": [
      "Walrus Punch does big damage and knocks a hero into the air.",
      "Snowball your allies into the fight with you.",
      "Ward their jungle before you gank so you can find a target.",
      "Ice Shards stop the hero from running."
    ],
    "avoid": "Using Snowball alone. Bring an ally with you so the gank has enough damage.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Defend towers with your team and Ice Shards the divers so they cannot run back."
  },
  {
    "title": "Team fights and Ice Shards",
    "goal": "Split their team with Ice Shards and save allies with Snowball in fights, and buy Force Staff, a common item here.",
    "loop": "Ice Shards their group to split them, Snowball onto their key hero with an ally, and Walrus Punch them.",
    "tips": [
      "Ice Shards can split their team in two.",
      "Snowball can pick up an ally who is caught and roll them out.",
      "Ward around Roshan before your team goes there.",
      "Walrus Punch their support before they use their saves."
    ],
    "avoid": "Ice Shards in the wrong spot. Plan where their team will run before you cast it.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Ice Shards the group that walks up to split them."
  },
  {
    "title": "Late game support",
    "goal": "Split their team with Ice Shards in every big fight, and buy Consecrated Wraps, a common late item.",
    "loop": "Stay near your team, Ice Shards their group when they commit, and Snowball allies out of danger.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Snowball your carry into the fight with you.",
      "Walrus Punch their carry when Black King Bar ends.",
      "Ice Shards on their ramp blocks them from coming down."
    ],
    "avoid": "Dying first before you cast Ice Shards. Stay near your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Snowball to reach the ones who buy back.",
    "behind": "Defend your base and split the group that walks up the ramp with Ice Shards."
  }
];

export default timeline;
