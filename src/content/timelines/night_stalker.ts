import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Void and the first night",
    "goal": "Win the offlane with Void and Hunter in the Night, and make the first night (minutes 5 to 10) your time to kill.",
    "loop": "Hit the enemy carry when they go for creeps, Void them at night to slow them, and chase them with your night speed.",
    "tips": [
      "Night Stalker gets more attack speed and move speed at night.",
      "Void slows the target much more at night.",
      "Crippling Fear silences enemies who stand near you, and lasts longer at night.",
      "Phase Boots are the first pro item on this role (pros: about 7 minutes)."
    ],
    "avoid": "Chasing heroes during the day. You are slow and weak in daylight.",
    "ahead": "Gank other lanes during the first night and kill heroes who walk alone.",
    "behind": "Stay near the wave during the day and wait for the night to fight."
  },
  {
    "title": "Blink Dagger and night ganks",
    "goal": "Buy Blink Dagger (pros: about 17 minutes) and gank heroes during every night.",
    "loop": "Farm during the day, gank during the night with Dark Ascension, Blink, Void and Crippling Fear.",
    "tips": [
      "Dark Ascension makes it night and lets you see over trees and cliffs.",
      "Blink Dagger lets you reach heroes before they react.",
      "Crippling Fear silences heroes so they cannot escape.",
      "Ward the jungle to see who is alone."
    ],
    "avoid": "Ganking during the day without Dark Ascension. You are much slower and weaker in daylight.",
    "ahead": "Take towers with your team after every won fight, and invade their jungle at night.",
    "behind": "Farm safely during the day, and wait for the night or your ultimate before you fight."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 28 minutes) and start every big fight at night, when you are strongest.",
    "loop": "Cast Dark Ascension, Blink onto their weakest hero, turn on Black King Bar, and silence the group with Crippling Fear.",
    "tips": [
      "Black King Bar stops their stuns while you chase.",
      "Kill their support first, so they have fewer saves.",
      "Ward around Roshan before you fight there.",
      "Dark Ascension turns any time of day into night."
    ],
    "avoid": "Starting a fight during the day without your ultimate. You lose your speed and your best slow.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only at night or with Dark Ascension, and farm safely during the day."
  },
  {
    "title": "Late game nights",
    "goal": "Start every big fight at night with Dark Ascension and kill their key hero before they can fight back.",
    "loop": "Cast Dark Ascension before fights, Blink in on their support or carry, and keep them silenced with Crippling Fear.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Nullifier are common late items.",
      "Plan big fights for the night, or use Dark Ascension to make one.",
      "Kill their supports first; they have the saves."
    ],
    "avoid": "Fighting during the day without Dark Ascension. You are much weaker in daylight.",
    "ahead": "End the game while their heroes are dead, and push at night when they cannot see you coming.",
    "behind": "Defend your base and wait for the night to catch heroes who walk out alone."
  }
];

export default timeline;
