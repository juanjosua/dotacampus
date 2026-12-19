import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sacred Arrow and roaming",
    "goal": "Help your lanes with Sacred Arrow, take runes, and buy Urn of Shadows (pros: about 7 minutes).",
    "loop": "Shoot Sacred Arrow from the fog at heroes who stand still, rotate to the lane with the best kill chance, and stack camps.",
    "tips": [
      "Sacred Arrow stuns longer the farther it flies before it hits.",
      "Starstorm hits enemies around you and hits the nearest enemy hero a second time.",
      "Leap jumps you forward and gives you attack speed for a short time.",
      "Urn of Shadows heals allies or hurts enemies after kills."
    ],
    "avoid": "Shooting Sacred Arrow at a hero who is walking freely. Wait until they stand still or are slowed.",
    "ahead": "Rotate between lanes, kill heroes with Arrow, and take the runes for your mid.",
    "behind": "Stack camps for your carry, ward the river, and save Arrow for the hero who ganks your team."
  },
  {
    "title": "Moonlight Shadow ganks",
    "goal": "Use Moonlight Shadow at level 6 to make your team invisible, and gank lanes with it.",
    "loop": "Gather your team, cast Moonlight Shadow, walk into a lane unseen, Arrow the target, and kill them.",
    "tips": [
      "Moonlight Shadow makes your whole team invisible for a short time.",
      "Use it to escape when your team is caught.",
      "Arrow the target before your team arrives.",
      "Ward their jungle before you gank so you know who can help them."
    ],
    "avoid": "Using Moonlight Shadow when they have sentries or Dust. Your team will be seen.",
    "ahead": "Take towers with your team after every won fight, and gank again as soon as Moonlight Shadow is ready.",
    "behind": "Keep Moonlight Shadow to save your team when they are caught, and stack camps for your cores."
  },
  {
    "title": "Eul's Scepter and fights",
    "goal": "Buy Eul's Scepter (pros: about 23 minutes) and set up kills with Cyclone and Arrow.",
    "loop": "Cyclone a hero, then Arrow them when they land so they cannot dodge it.",
    "tips": [
      "Eul's Scepter lifts a hero so your Arrow cannot miss.",
      "Leap gets you out of a jump, or in range for a short Arrow.",
      "Ward before Roshan and fight in narrow places.",
      "Starstorm finishes low heroes who run away near you."
    ],
    "avoid": "Standing in front of your team. Mirana has low health and is an easy first kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Arrow heroes who push too far."
  },
  {
    "title": "Late game support",
    "goal": "Keep your team safe with Moonlight Shadow and land Arrow on their key hero.",
    "loop": "Stay behind your team, Arrow their carry, and Moonlight Shadow to start or escape fights.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Spirit Vessel and Rod of Atos are common late items.",
      "Moonlight Shadow before a fight for a surprise start.",
      "Arrow their carry when they are held."
    ],
    "avoid": "Dying first before you cast Moonlight Shadow. Your team needs it to start or to escape.",
    "ahead": "End the game while their heroes are dead, with Moonlight Shadow to walk up their ramp unseen.",
    "behind": "Defend your base, Arrow heroes who walk up the ramp, and use Moonlight Shadow to save your team."
  }
];

export default timeline;
