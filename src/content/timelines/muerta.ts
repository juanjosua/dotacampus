import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dead Shot lane",
    "goal": "Farm the safe lane, win trades with Dead Shot and The Calling, and reach your first items without dying.",
    "loop": "Last hit from range, Dead Shot a creep or tree so it bounces into the enemy laner, and use The Calling when they dive you.",
    "tips": [
      "Dead Shot bounces off a tree or unit and makes the hero it hits run away in fear.",
      "The Calling summons spirits that slow and silence enemies near them.",
      "Gunslinger sometimes fires an extra shot at a second target.",
      "Power Treads and Falcon Blade are the most common first items in public games."
    ],
    "avoid": "Spending Dead Shot on last hits. It is your escape and your best way to start a kill.",
    "ahead": "Push your wave, take their T1 with your support, and farm the nearby jungle camps.",
    "behind": "Farm under your tower and keep The Calling ready to stop their dive."
  },
  {
    "title": "Mjollnir farm",
    "goal": "Finish Mjollnir or Mask of Madness, common items here, and farm fast across the map.",
    "loop": "Farm lanes and camps, join fights near you with Pierce the Veil, and go back to farming afterwards.",
    "tips": [
      "Pierce the Veil turns your attacks into magic damage and makes you immune to physical damage.",
      "Use Pierce the Veil against right-click heroes who jump on you.",
      "Mjollnir's chain lightning helps you clear camps and waves faster.",
      "Hurricane Pike gives range and an escape."
    ],
    "avoid": "Using Pierce the Veil against a team with heavy magic damage. You are still hurt by spells.",
    "ahead": "Take towers with your team after every won fight, and farm the enemy jungle when they are dead.",
    "behind": "Farm safely near your towers and wait for Black King Bar before big fights."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Buy Black King Bar, a common item here, and shoot their team from the back of every fight.",
    "loop": "Stand behind your team, wait for their stuns to be used, then Black King Bar and Pierce the Veil and hit the closest weak hero.",
    "tips": [
      "Black King Bar stops their stuns and silences while you shoot.",
      "Dead Shot the hero who jumps on you, so they run away in fear.",
      "Ward around Roshan before your team goes there.",
      "Daedalus is a common next item for bigger hits."
    ],
    "avoid": "Standing in front of your team before their stuns are used. You are the hero they want to catch.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Farm safe lanes and fight only near your towers until your next big item."
  },
  {
    "title": "Late game shooter",
    "goal": "Stay alive behind your team and shoot their key heroes in every big fight.",
    "loop": "Stand behind your team, use Pierce the Veil when their right-click heroes reach you, and keep farming between fights.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Satanic and Swift Blink are common late items.",
      "Pierce the Veil is strongest against right-click carries.",
      "Dead Shot the hero who jumps on you so your team can kill them."
    ],
    "avoid": "Being caught alone while you farm. Their team will hunt you first in the late game.",
    "ahead": "End the game while their heroes are dead, and shoot buildings from range.",
    "behind": "Defend your base from behind your towers and shoot the first hero who walks up the ramp."
  }
];

export default timeline;
