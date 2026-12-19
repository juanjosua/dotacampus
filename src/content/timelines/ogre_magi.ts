import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fireblast in lane",
    "goal": "Win the lane with Fireblast stuns and Ignite, and keep your carry safe by soaking harass with your big health pool.",
    "loop": "Fireblast the enemy laner when your carry can follow, Ignite to slow and burn, and stand in front to block their harass.",
    "tips": [
      "Phase Boots are the most common first boots in public games.",
      "Multicast can cast Fireblast or Ignite again for free.",
      "Bloodlust gives your carry attack speed and move speed.",
      "Ogre is tanky, so stand in front to take harass meant for your carry."
    ],
    "avoid": "Using Fireblast on creeps. It is your only stun, and the enemy knows when it is gone.",
    "ahead": "Rotate to mid after level 6 and gank with Fireblast, Ignite and Bloodlust on your mid player.",
    "behind": "Stay near your tower and keep Fireblast for the hero who dives your carry."
  },
  {
    "title": "Hand of Midas and ganks",
    "goal": "Get Hand of Midas early, a common item here, and gank with Fireblast and Bloodlust.",
    "loop": "Use Midas every time it is ready, gank the side lanes, and Bloodlust your carry before fights.",
    "tips": [
      "Midas gives gold and experience every time you use it.",
      "Bloodlust on a melee carry also speeds up their farming.",
      "Multicast is random, so cast your spells often to get more of them.",
      "Ward the lane you want to gank so you see who is there."
    ],
    "avoid": "Keeping Bloodlust for yourself. Your carry wants it more and fights better with it.",
    "ahead": "Take towers with your team after every won fight, with Bloodlust on whoever hits the tower.",
    "behind": "Defend towers and save Fireblast for the hero who dives in first."
  },
  {
    "title": "Blink Dagger stuns",
    "goal": "Blink in, Fireblast their key hero, and buy Aghanim's Scepter or Solar Crest, common items here.",
    "loop": "Hide near the fight, blink in on their support or carry, Fireblast, Ignite and Bloodlust your team.",
    "tips": [
      "Aghanim's Scepter adds a second Fireblast, so you can stun twice.",
      "Glimmer Cape saves an ally from magic damage.",
      "Ignite slows and burns every hero it hits with Multicast.",
      "Ward around Roshan before you fight there."
    ],
    "avoid": "Blinking in before your team is close enough to hit the stunned hero.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where you can blink in on heroes who push too far."
  },
  {
    "title": "Late game support",
    "goal": "Stun their key hero and keep your team fast with Bloodlust in every big fight.",
    "loop": "Stand near your carry, Bloodlust them, Fireblast who jumps on them, and stay alive.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse and Black King Bar are common late items.",
      "Bloodlust your carry before the fight starts, not after.",
      "Fireblast their support first so they cannot stun your carry."
    ],
    "avoid": "Dying first before you cast your stuns. Wait for their jump, then answer it.",
    "ahead": "End the game while their heroes are dead, with Bloodlust on every hero hitting buildings.",
    "behind": "Defend your base and Fireblast the first hero who comes up the ramp."
  }
];

export default timeline;
