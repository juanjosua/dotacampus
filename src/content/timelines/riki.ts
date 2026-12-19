import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Hide and harass",
    "goal": "Last hit well, stay alive, and hit enemies from behind with Cloak and Dagger.",
    "loop": "Hit from behind the enemy for backstab damage. Smoke Screen silences and makes them miss; Blink Strike jumps onto a hero or a creep.",
    "tips": [
      "Power Treads is a common early item (pros: about 10 minutes).",
      "Riki is always invisible, but Dust and Sentry Wards show you.",
      "Tricks of the Trade hides you and hits everyone around you."
    ],
    "avoid": "Fighting a hero who has Dust of Appearance in their items. You lose your invisibility for the whole fight.",
    "ahead": "Walk to the side lanes and kill a support who stands alone.",
    "behind": "Farm the jungle near mid, stay out of their sight, and wait for Diffusal Blade."
  },
  {
    "title": "Diffusal Blade and pick offs",
    "goal": "Diffusal Blade (pros: about 17 minutes) to burn mana and slow the heroes you catch.",
    "loop": "Farm a lane and a camp, check the map for a lone hero, walk to them invisible, Smoke Screen and kill them from behind.",
    "tips": [
      "Pick heroes with low health and no escape first.",
      "Blink Strike to the back of a hero for full backstab damage.",
      "Every kill you get on a support means less vision and fewer wards for the enemy."
    ],
    "avoid": "Attacking a hero who stands next to their team. You cannot kill one while four hit you.",
    "ahead": "Keep killing their supports so the enemy cannot ward the map or find you.",
    "behind": "Farm safely and only pick off heroes who walk alone near your side."
  },
  {
    "title": "Manta Style and fights",
    "goal": "Manta Style and Black King Bar (pros: about 30-31 minutes) to fight through Dust and stuns.",
    "loop": "Wait invisible near the fight, let your team start it, then Smoke Screen the group and Tricks of the Trade their backline.",
    "tips": [
      "Manta Style removes Dust of Appearance from you.",
      "Black King Bar lets you keep hitting when they find you.",
      "Smoke Screen on their spell casters stops their spells."
    ],
    "avoid": "Standing near their Sentry Wards. Kill or avoid them before the fight.",
    "ahead": "Take Roshan with your team while you watch for enemies who come to stop it.",
    "behind": "Defend high ground from behind and kill heroes who walk up first."
  },
  {
    "title": "Late game assassin",
    "goal": "Disperser and Monkey King Bar (pros: about 34-35 minutes) to hit through evasion.",
    "loop": "Fight with your team, wait for the enemy to use its spells, and kill their weakest hero from behind.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Skull Basher (pros: about 37 minutes) adds a stun to your hits.",
      "Push side lanes when your team holds the middle."
    ],
    "avoid": "Getting caught by true sight alone. Late heroes kill you in seconds when they can see you.",
    "ahead": "End the game while their key heroes are dead, and keep killing the ones who buy back.",
    "behind": "Defend your base and pick off heroes who walk up the ramp alone."
  }
];

export default timeline;
