import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Bramble Maze and Cursed Crown lane",
    "goal": "Harass the enemy laners, root them with Bramble Maze, and stun them with Cursed Crown.",
    "loop": "Cursed Crown a hero who stands near others; after a few seconds it stuns everyone around them. Bramble Maze where they walk to roots them.",
    "tips": [
      "Boots of Speed (pros: about 6 minutes) and Tranquil Boots (about 11).",
      "Shadow Realm makes you untargetable and your next hit stronger; use it to escape.",
      "Terrorize at level 6 fears everyone in an area."
    ],
    "avoid": "Walking forward without Shadow Realm ready.",
    "ahead": "Rotate to mid and set up kills with Cursed Crown and Bramble Maze.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Ganks and Terrorize",
    "goal": "Essence Distiller (pros: about 18 minutes) for more mana and health.",
    "loop": "Smoke with your team, Cursed Crown a group, and Bramble Maze heroes who run.",
    "tips": [
      "Terrorize makes enemies run away; use it to stop a dive or break their fight.",
      "Shadow Realm hits hard from range.",
      "Ward the enemy jungle."
    ],
    "avoid": "Using Terrorize when your team needs the enemy to stay close.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Defend towers and Terrorize the heroes who dive."
  },
  {
    "title": "Fights and saves",
    "goal": "Eul's Scepter (pros: about 28 minutes) to save yourself.",
    "loop": "Stand back, Cursed Crown the group, Bramble Maze, and Terrorize when they jump on your team.",
    "tips": [
      "Shadow Realm escapes from a stun.",
      "Ward around Roshan.",
      "Cursed Crown a hero in the middle."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Terrorize them on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Blink Dagger (pros: about 34 minutes) to place your spells well.",
    "loop": "Hide near the fight, blink in, Cursed Crown and Terrorize.",
    "tips": [
      "Keep buyback gold.",
      "Aeon Disk (pros: about 48 minutes) saves you."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
