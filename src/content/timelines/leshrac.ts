import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lightning Storm mid",
    "goal": "Win the mid lane with Split Earth and Lightning Storm, and buy Arcane Boots, a common first item here.",
    "loop": "Last hit, Lightning Storm the enemy mid when they walk up, Split Earth them when they stand still, and push the wave fast.",
    "tips": [
      "Split Earth stuns enemies in an area after a short delay.",
      "Diabolic Edict hurts enemies and buildings around you.",
      "Lightning Storm jumps between enemies and slows them.",
      "Falcon Blade is a common early item for this hero."
    ],
    "avoid": "Using Split Earth when they can walk out. Cast it when they are stuck or busy hitting creeps.",
    "ahead": "Push the mid tower with Diabolic Edict, then gank a side lane with Split Earth.",
    "behind": "Farm the wave under your tower with Lightning Storm and wait for Blink Dagger."
  },
  {
    "title": "Blink Dagger and pushes",
    "goal": "Buy Blink Dagger and Kaya and Sange, common items here, and push towers fast with Diabolic Edict.",
    "loop": "Push lanes with Diabolic Edict on towers, Blink onto heroes who stand alone, and turn on Pulse Nova when they fight you.",
    "tips": [
      "Pulse Nova hurts every enemy around you while it uses your mana.",
      "Diabolic Edict takes towers fast when no creeps are near you.",
      "Ward their jungle before you gank so you can find a target.",
      "Blink then Split Earth gives a stun they cannot dodge."
    ],
    "avoid": "Turning on Pulse Nova with low mana. You run out fast and lose your damage.",
    "ahead": "Take towers with your team after every won fight, and push the next lane with Edict.",
    "behind": "Defend towers with your team and push far lanes when their heroes are away."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Buy Black King Bar, a common item here, and stand in fights with Pulse Nova on.",
    "loop": "Blink into their team, turn on Black King Bar and Pulse Nova, Split Earth their group, and keep hitting with Lightning Storm.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Pulse Nova hurts their whole team more the longer the fight goes.",
      "Ward around Roshan before your team goes there.",
      "Bloodstone is a common item that keeps your mana up."
    ],
    "avoid": "Blinking in before your team is close. You are not tanky enough to fight five alone.",
    "ahead": "Take Roshan after a won fight and push high ground with Diabolic Edict.",
    "behind": "Fight only near your towers, with Pulse Nova on, and Split Earth the group that walks up."
  },
  {
    "title": "Late game mana",
    "goal": "Win the late fights with Pulse Nova damage, and buy Shiva's Guard or Scythe of Vyse, common late items.",
    "loop": "Stay near your team, Blink in when they group, turn on Pulse Nova, and Split Earth their heroes.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Pulse Nova needs a big mana pool, so keep your mana items.",
      "Split Earth their group on the high-ground ramp.",
      "Diabolic Edict their buildings when their heroes are dead."
    ],
    "avoid": "Running out of mana in a long fight. Pulse Nova stops and your damage drops.",
    "ahead": "End the game while their heroes are dead, with Edict on their buildings.",
    "behind": "Defend your base and Split Earth the group that walks up the ramp."
  }
];

export default timeline;
