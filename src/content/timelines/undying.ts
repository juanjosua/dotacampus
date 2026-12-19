import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Decay lane",
    "goal": "Steal strength with Decay, win the lane for your carry, and keep your mana for fights.",
    "loop": "Decay the enemy laners when they stand together, Soul Rip them when many creeps are near, and pull creeps for your carry.",
    "tips": [
      "Phase Boots are the most common first boots in public games.",
      "Decay steals strength, so you get tankier while they get weaker.",
      "Soul Rip can also heal an ally or your Tombstone.",
      "Stack the small camp before you pull it."
    ],
    "avoid": "Using all your mana on Decay and having none left when the enemy laners dive your carry.",
    "ahead": "Rotate to mid and help your mid with Decay, then come back before your lane loses its wave.",
    "behind": "Stay near your tower, pull waves for your carry, and Soul Rip them when they come to dive."
  },
  {
    "title": "Tombstone fights",
    "goal": "Tombstone and Flesh Golem at level 6 to win fights, and buy Blink Dagger, the most common first big item.",
    "loop": "Join fights, drop Tombstone where the enemy stands, turn into Flesh Golem, and Decay the group.",
    "tips": [
      "Zombies from Tombstone slow every enemy near it.",
      "Flesh Golem makes enemies near you take more damage.",
      "Soul Rip the ally who is low on health.",
      "Blink lets you put Tombstone right in their team."
    ],
    "avoid": "Dropping Tombstone where ranged heroes kill it fast from outside the zombies' reach.",
    "ahead": "Take towers with your team after every won fight, with Tombstone under the tower.",
    "behind": "Defend towers with Tombstone on the ground they must walk through, so the zombies slow them while they hit the tower."
  },
  {
    "title": "Tank for the team",
    "goal": "Stand in front with Flesh Golem and Black King Bar, common items here, and slow their whole team with Tombstone.",
    "loop": "Smoke with your team, Tombstone in their middle, Golem, Decay, and stay alive while your cores hit.",
    "tips": [
      "Black King Bar lets you stay in their team while Tombstone works.",
      "Glimmer Cape saves an ally from magic damage.",
      "Ward before Roshan and fight in narrow places.",
      "Cast Decay often in fights; every hit steals more strength and makes you tankier."
    ],
    "avoid": "Being the only hero in their team. Wait until your cores are close.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Tombstone holds them in place while your tower and team hit them."
  },
  {
    "title": "Late game zombies",
    "goal": "Drop Tombstone in every big fight, tank damage in Flesh Golem form, and keep your cores alive with Soul Rip.",
    "loop": "Stand with your team, Tombstone where they fight, Golem, and Soul Rip allies who are low.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Lotus Orb are common late items.",
      "Tombstone on their high-ground ramp slows defenders.",
      "Shiva's Guard adds armor and slows their attacks around you."
    ],
    "avoid": "Dropping Tombstone far from the fight. It must be where the heroes are.",
    "ahead": "End the game while their heroes are dead, with Tombstone next to their buildings.",
    "behind": "Defend your high ground with Tombstone on the ramp and wait for their mistake."
  }
];

export default timeline;
