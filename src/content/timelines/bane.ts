import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Brain Sap and Enfeeble lane",
    "goal": "Win the lane with Brain Sap and Enfeeble, and keep your carry safe with Nightmare.",
    "loop": "Brain Sap the enemy laner who walks up, Enfeeble their carry so their hits do less, and Nightmare the hero who dives your carry.",
    "tips": [
      "Brain Sap hurts an enemy and heals you.",
      "Enfeeble lowers the damage of the target.",
      "Nightmare puts a hero to sleep; any hit wakes them.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Using Nightmare on a hero your carry is hitting. The first hit wakes them.",
    "ahead": "Rotate to mid after your carry's lane is safe, and gank with Nightmare and Brain Sap.",
    "behind": "Stay near your tower and Nightmare the hero who dives your carry."
  },
  {
    "title": "Fiend's Grip and ganks",
    "goal": "Use Fiend's Grip at level 6 to hold one hero while your team kills them, and buy Arcane Boots (pros: about 12 minutes).",
    "loop": "Smoke with your team, Nightmare the target to stop them from running, then Fiend's Grip them while your team hits.",
    "tips": [
      "Fiend's Grip holds a hero and drains their mana while you keep channelling.",
      "Stand where their team cannot reach you to stop the channel.",
      "Ward their jungle before you gank so you can find a lone hero.",
      "Brain Sap heals you when you are low after a fight."
    ],
    "avoid": "Channelling Fiend's Grip where their team can stun you. The hold breaks and the target walks away.",
    "ahead": "Take towers with your team after every won fight, and keep ganking the lane with the weakest heroes.",
    "behind": "Defend towers with your team and Nightmare the first hero who dives, so the dive stops."
  },
  {
    "title": "Aether Lens and big grips",
    "goal": "Buy Aether Lens or Glimmer Cape, common items here, and Grip their carry from far away in every fight.",
    "loop": "Stand behind your team, wait for their carry to show up, Fiend's Grip them, and Nightmare the hero who jumps on you.",
    "tips": [
      "Aether Lens adds cast range so you can Grip from outside their reach.",
      "Glimmer Cape protects you or an ally from magic damage.",
      "Ward around Roshan before your team goes there.",
      "Enfeeble their carry before the fight to cut their damage."
    ],
    "avoid": "Standing in front of your team. Bane is the easiest hero on your team to kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Grip the first carry who comes up."
  },
  {
    "title": "Late game control",
    "goal": "Hold their carry with Fiend's Grip in every big fight and stay alive until the fight starts.",
    "loop": "Stand behind your team, Nightmare their first jumper, and Fiend's Grip their carry when they commit.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter is a common late item for this hero.",
      "Grip their carry when their Black King Bar has ended.",
      "Nightmare the hero who jumps on you, then step away."
    ],
    "avoid": "Dying first before you cast Fiend's Grip. Their team will try to catch you first.",
    "ahead": "End the game while their heroes are dead, with Grip ready for their buybacks.",
    "behind": "Defend your base and Grip the first core who walks up the ramp."
  }
];

export default timeline;
