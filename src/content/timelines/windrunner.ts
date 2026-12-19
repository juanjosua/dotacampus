import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Powershot and Shackleshot lane",
    "goal": "Harass with Powershot, stun with Shackleshot, and help your carry win the lane.",
    "loop": "Powershot hits everyone in a line; aim it through the wave at the heroes behind. Shackleshot binds a hero to a tree, creep or hero right behind them.",
    "tips": [
      "Boots of Speed (pros: about 6 minutes).",
      "Windrun makes you fast and makes attacks miss you; it is your escape.",
      "Focus Fire at level 6 makes you attack one target very fast."
    ],
    "avoid": "Shackleshot with nothing behind the hero. Without a tree or unit behind them, the stun is very short.",
    "ahead": "Walk to mid with Shackleshot ready; the mid hero often stands near trees.",
    "behind": "Stay near your tower, ward your side, and keep your carry farming with Shackleshot ready."
  },
  {
    "title": "Ganks from the trees",
    "goal": "Essence Distiller (pros: about 16 minutes) for mana, then gank the side lanes.",
    "loop": "Walk through the jungle to a hero who stands near trees, Shackleshot them to a tree, Powershot, and Focus Fire them down.",
    "tips": [
      "Come from the side, so the tree or creep is right behind the hero.",
      "Windrun away if their team comes to help.",
      "Focus Fire also takes towers fast after a kill."
    ],
    "avoid": "Throwing Shackleshot from a bad angle. Move first until the tree is behind your target.",
    "ahead": "Keep ganking side lanes and hit the tower after each kill with Focus Fire.",
    "behind": "Defend under your towers with your team and Shackleshot the heroes who dive."
  },
  {
    "title": "Force Staff and team fights",
    "goal": "Consecrated Wraps and Force Staff (pros: about 25-29 minutes) to stay alive in fights.",
    "loop": "Stand at the side of the fight, Shackleshot two heroes who stand close, Powershot the line, and Focus Fire the stunned hero.",
    "tips": [
      "Two heroes in a line make Shackleshot stun both of them.",
      "Windrun when a carry jumps on you; most attacks miss.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking first into fog to ward. Windranger has little health once Windrun is used.",
    "ahead": "Take Roshan with your team and push high ground with Focus Fire on the towers.",
    "behind": "Defend high ground; the ramp lines heroes up for Powershot and Shackleshot."
  },
  {
    "title": "Late game damage and control",
    "goal": "Blink Dagger (pros: about 33 minutes) to reach the right angle for Shackleshot.",
    "loop": "Wait in fog near the fight, blink to a spot behind their key hero, Shackleshot them, and Focus Fire.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Black King Bar (pros: about 40 minutes) lets you Focus Fire through stuns.",
      "Shackle their carry first; a carry who cannot move cannot fight."
    ],
    "avoid": "Being the first hero they see. You start fights well from the side, not from the front.",
    "ahead": "End the game while their heroes are dead; Focus Fire takes buildings fast.",
    "behind": "Defend your base and Shackleshot the hero who climbs the ramp first."
  }
];

export default timeline;
