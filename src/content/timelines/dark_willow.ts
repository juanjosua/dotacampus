import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Bramble Maze and Cursed Crown lane",
    "goal": "Help your lane with Bramble Maze and Cursed Crown, and buy Tranquil Boots (pros: about 11 minutes).",
    "loop": "Cursed Crown the enemy laner who walks up, Bramble Maze where they will walk, and pull the small camp.",
    "tips": [
      "Bramble Maze plants thorns that root and hurt enemies who touch them.",
      "Cursed Crown stuns a hero and the heroes around them after a short delay.",
      "Shadow Realm hides you and makes your next attack hit harder.",
      "A Magic Wand is common early (pros: about 10 minutes)."
    ],
    "avoid": "Casting Cursed Crown on a hero who can walk away from it. Cast it when they are stuck.",
    "ahead": "Rotate to mid at level 6 and gank with Terrorize and Cursed Crown.",
    "behind": "Stay near your tower and Shadow Realm away when they dive you."
  },
  {
    "title": "Ganks and Terrorize",
    "goal": "Gank lanes with Bedlam and Terrorize, and buy Essence Distiller (pros: about 18 minutes).",
    "loop": "Smoke with your team, Cursed Crown a hero, Bramble Maze the path, and use Bedlam to hurt them while they are stuck.",
    "tips": [
      "Bedlam sends your fairy to hit enemies around you.",
      "Terrorize makes enemies run away in fear.",
      "Ward their jungle before you gank so you can find a target.",
      "Shadow Realm saves you when they come."
    ],
    "avoid": "Using Terrorize on heroes who are already running away. It turns a fight, not a chase.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Bedlam.",
    "behind": "Defend towers with your team and Terrorize the divers under your tower."
  },
  {
    "title": "Fights and saves",
    "goal": "Stop their team with Terrorize and Cursed Crown in fights, and stay alive with Shadow Realm.",
    "loop": "Stand behind your team, Terrorize their group when they dive, and Bramble Maze where they will run.",
    "tips": [
      "Terrorize makes their whole team run away for a few seconds.",
      "Eul's Scepter and Aeon Disk keep you alive.",
      "Ward around Roshan before your team goes there.",
      "Shadow Realm hides you so they cannot target you with spells."
    ],
    "avoid": "Using Terrorize too early. Wait for their team to commit to a fight.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Terrorize the group that walks up together."
  },
  {
    "title": "Late game control",
    "goal": "Turn big fights with Terrorize and keep yourself alive with Shadow Realm.",
    "loop": "Stay behind your team, Terrorize their team when they dive, and Cursed Crown the heroes who stand close.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Blink Dagger is a common late item (pros: about 34 minutes).",
      "Terrorize their team when they walk up your ramp.",
      "Shadow Realm can make their biggest spell miss you."
    ],
    "avoid": "Dying first before you cast Terrorize. Stay hidden behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Terrorize ready for their buybacks.",
    "behind": "Defend your base and Terrorize the group that walks up the ramp."
  }
];

export default timeline;
