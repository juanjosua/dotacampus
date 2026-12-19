import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Earthbind mid",
    "goal": "Win the mid lane with Earthbind and Poof, and reach level 4 quickly so your next Meepo can help you farm and fight.",
    "loop": "Last hit, root the enemy mid with Earthbind when they walk up, Poof onto them for damage, and take the runes.",
    "tips": [
      "If any Meepo dies, they all die, so watch the health of every Meepo, not only the main one.",
      "Poof teleports a Meepo to another Meepo and hurts enemies at both ends.",
      "Ransack steals health with every hit, which keeps your Meepos alive while farming.",
      "Power Treads and Dragon Lance are common first items in public games."
    ],
    "avoid": "Leaving a Meepo alone in the lane while you farm elsewhere. One caught Meepo means all of you die.",
    "ahead": "Gank side lanes with Earthbind and Poof after level 6, and keep one Meepo pushing the mid wave.",
    "behind": "Farm the wave under your tower with every Meepo, and stay out of their reach until you have more levels."
  },
  {
    "title": "Farm with clones",
    "goal": "Farm with every Meepo at once and finish Blink Dagger, the most common first big item, as soon as you can.",
    "loop": "Send each Meepo to a different camp or lane, Poof between them when a camp is done, and join fights when your team groups.",
    "tips": [
      "Clear jungle camps with Poofs from several Meepos at once.",
      "Keep one Meepo near your team so you can Poof to a fight.",
      "Sange and Yasha is a common item for health and speed.",
      "Put a ward near where your Meepos farm so you see ganks early."
    ],
    "avoid": "Farming with Meepos in places the enemy can see. One dead Meepo kills them all.",
    "ahead": "Gank side lanes when an enemy is alone, and take their outer towers when their heroes are elsewhere.",
    "behind": "Farm near your own towers and only fight when your team is close enough to help."
  },
  {
    "title": "Blink fights",
    "goal": "Blink in with one Meepo, Earthbind the target, and Poof the rest in so they die before they can react.",
    "loop": "Blink onto a hero, Earthbind them, Poof all Meepos in, and kill them before their team arrives.",
    "tips": [
      "Aghanim's Scepter and Eye of Skadi are common items for fights.",
      "Catch supports who walk alone; they die in seconds.",
      "Earthbind first so the target cannot run while you Poof.",
      "Ward before fights so you know when they group."
    ],
    "avoid": "Jumping a group with big area spells ready. Your Meepos die all at once.",
    "ahead": "Take Roshan after a won fight and push high ground with your team.",
    "behind": "Farm safely and pick off heroes who walk alone, instead of joining their grouped fights."
  },
  {
    "title": "End before late",
    "goal": "End the game before area damage heroes and late carries outscale you.",
    "loop": "Pick off heroes, push towers with Poof, and avoid big fights against area spells.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Butterfly and Swift Blink are common late items.",
      "Send spare Meepos to push the lanes nobody is defending.",
      "Catch their support before a fight so they have fewer spells."
    ],
    "avoid": "Waiting for a big fight against their full team. Area spells kill all your Meepos together.",
    "ahead": "End the game while their heroes are dead, with all your Meepos on the same building.",
    "behind": "Defend your base and farm the lanes they leave alone until you can catch someone out."
  }
];

export default timeline;
