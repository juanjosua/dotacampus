import type { RoleInput } from "@/schemas/guide.schema";

const pos2: RoleInput = {
  id: "pos2",
  pos: 2,
  name: "Mid",
  tagline: "Win your lane, control the runes, set the game's tempo.",
  summary:
    "Mid gets solo experience and the closest runes. You hit your power spikes first, so your job is to use them: rotate, kill, and force the enemy to react to you.",
  mindset: [
    "You have the earliest power spike in the game. Spend it on the map, not only in the middle lane.",
    "Every rune you control is one your opponent does not.",
    "A rotation that kills nobody but costs you a wave is still a loss. Rotate with a plan.",
  ],
  meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "Mid Tier 1/2 towers moved in 7.42; Invisibility runes now give a Disguise buff." },
  phases: [
    {
      id: "laning",
      goals: [
        "Win the last-hit and deny battle against the enemy mid.",
        "Reach level 6 before the enemy mid.",
        "Control the water and power runes.",
      ],
      doThis: [
        "Watch the enemy mid's mana and cooldowns; trade hits when their key spell is down.",
        "Go to the rune a few seconds early and keep your lane's creeps where you can see them.",
        "Bottle or regen items let you stay in lane after rune fights; buy them early.",
      ],
      avoid: [
        "Missing a wave to chase a rune you have no vision of.",
        "Standing in the river when enemy supports are missing.",
        "Taking long trades against a hero that out-damages you early.",
      ],
    },
    {
      id: "mid",
      goals: [
        "Use your level and item lead to kill heroes on the side lanes.",
        "Take the enemy mid Tier 1 so your team controls the river.",
        "Group with your offlaner and supports for early objectives like the Tormentor.",
      ],
      doThis: [
        "Push the mid wave before rotating so you do not lose experience.",
        "Rotate to the lane where an enemy is pushed up without vision.",
        "Show up on one side, then go back to farm while the enemy reacts.",
      ],
      avoid: [
        "Farming the jungle for long stretches while your team is fighting 4v5.",
        "Rotating to a lane where the enemy is under their own tower.",
        "Diving after a kill when you are your team's main damage and have no escape.",
      ],
    },
    {
      id: "late",
      goals: [
        "Be the second carry: deal damage in fights and protect your Pos 1.",
        "Use your mobility to catch heroes who wander alone.",
        "Help your team keep Roshan and map control.",
      ],
      doThis: [
        "Fight from where your key spells can hit several enemies.",
        "Keep buyback gold when the game is close.",
        "Push side lanes on the side of the map where your team will fight next.",
      ],
      avoid: [
        "Starting fights alone when your Pos 1 is not ready.",
        "Spending all your gold on luxury items before Black King Bar or a defensive item.",
        "Losing track of the enemy's big initiator before a fight.",
      ],
    },
  ],
  timings: [
    { at: "2:00 · 4:00", what: "Water runes spawn in the river.", why: "Free regen: take them to stay in lane longer." },
    { at: "6:00", what: "First power rune; then every 2:00.", why: "Haste, Double Damage, Invisibility and others decide early kills. Be there first." },
    { at: "7:00", what: "Shrines of Wisdom start giving experience.", why: "Know where your team's shrine is; contesting it is a real fight." },
    { at: "~10:00", what: "Your first big rotation window.", why: "Most mids have level 6 and a core item: look for kills on side lanes." },
    { at: "15:00", what: "First Tormentor spawns (7.42).", why: "Mid's damage helps take it fast; the Shard can be a big power spike." },
  ],
  scenarios: [
    {
      id: "rune-rotate-or-stay",
      title: "6:00 rune — rotate or stay?",
      situation: "6:00. You win the rune fight and take a Haste rune. The enemy offlaner is pushed up in your safe lane with no ward on the river.",
      takeaway: "A power rune is a ticket for one rotation. Push your wave first, then use the rune on the lane with the most overextended enemy. Come back for the next wave.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Take the rune, then push your wave",
          text: "Grab the rune, clear your mid wave so it pushes towards the enemy tower. You lose almost no experience while you are away.",
          tokens: [
            { id: "m", kind: "ally", label: "2", at: "runeBot" },
            { id: "em", kind: "enemy", label: "2", at: [50.5, 48.7] },
            { id: "w", kind: "allyCreeps", at: [50.7, 48.4] },
          ],
          focus: "runeBot",
        },
        {
          title: "Pick the target",
          text: "The enemy offlaner is deep in your safe lane. Your carry and support are already there: a 3v1 or 3v2 with Haste is almost a free kill.",
          tokens: [
            { id: "e3", kind: "enemy", label: "3", at: [77.4, 83.6] },
            { id: "c", kind: "ally", label: "1", at: [73.6, 84.6] },
            { id: "s5", kind: "ally", label: "5", at: [73.8, 80.9] },
          ],
          arrows: [{ from: "runeBot", to: [76.5, 79.6] }],
          focus: [77.4, 83.6],
        },
        {
          title: "Kill, then back to mid",
          text: "After the kill, return to mid for the next wave and the next rune. The enemy now has to respect three lanes at once.",
          tokens: [{ id: "m", kind: "ally", label: "2", at: [44.6, 53.4] }],
          remove: ["e3"],
          arrows: [{ from: [76.5, 79.6], to: [44.6, 53.4], dashed: true }],
        },
      ],
    },
    {
      id: "won-mid-take-tower",
      title: "We won mid — how do we use it?",
      situation: "9:00. You are a level ahead of the enemy mid and they are low on health and mana.",
      takeaway: "A won mid becomes a tower and river control. Force the enemy mid out, hit the tower with your wave, then rotate while they are rebuilding.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Zone the enemy mid",
          text: "Push the wave and stand where the enemy mid has to come into your range to last hit.",
          tokens: [
            { id: "m", kind: "ally", label: "2", at: [50.1, 48.1] },
            { id: "em", kind: "enemy", label: "2", at: [53.4, 44.6] },
            { id: "w", kind: "allyCreeps", at: [50, 48] },
          ],
        },
        {
          title: "Bring a support for the tower",
          text: "Your Pos 4 comes through the river. Two heroes plus a wave take a Tier 1 quickly, and the enemy mid cannot stop it alone.",
          tokens: [
            { id: "s4", kind: "ally", label: "4", at: [48.4, 45.8] },
            { id: "w", kind: "allyCreeps", at: [51.4, 46.6] },
          ],
          arrows: [{ from: "runeTop", to: [48.4, 45.8] }],
          focus: "direMidT1",
        },
        {
          title: "Own the river",
          text: "With the mid tower gone, your team can ward deeper and control both runes. That is the real prize.",
          tokens: [
            { id: "wd", kind: "ward", at: [57.6, 50.5] },
            { id: "m", kind: "ally", label: "2", at: "runeTop" },
          ],
          remove: ["em"],
        },
      ],
    },
    {
      id: "trapped-in-base-comeback",
      title: "Behind and trapped in base — where is the comeback?",
      situation: "28:00. The enemy took all your Tier 2 towers. They are splitting up to farm the map.",
      takeaway: "When you are behind, do not fight their five on their terms. Defend with waves, wait for one enemy to farm alone, smoke, and kill them. One good pickoff buys you Roshan or a tower.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Clear waves from safety",
          text: "Use your spells to clear waves from high ground. Every wave you clear without dying is a minute you gain.",
          tokens: [
            { id: "m", kind: "ally", label: "2", at: [24, 71.8] },
            { id: "w", kind: "enemyCreeps", at: [32.2, 63.6] },
          ],
          focus: "radMidT3",
        },
        {
          title: "Find the lone farmer",
          text: "Their carry is farming your jungle alone. The rest of their team is on the other side of the map.",
          tokens: [
            { id: "e1", kind: "enemy", label: "1", at: "radJungle" },
            { id: "e3", kind: "enemy", label: "3", at: [6.4, 32.8] },
            { id: "e4", kind: "enemy", label: "4", at: [3.4, 27.8] },
          ],
          focus: "radJungle",
        },
        {
          title: "Smoke and strike",
          text: "Smoke together, walk out of sight, and catch the carry. Then immediately take something: Roshan, a Tormentor or a tower.",
          tokens: [
            { id: "sm", kind: "smoke", at: [36.9, 75.4] },
            { id: "m", kind: "ally", label: "2", at: [46.5, 72.4] },
            { id: "a4", kind: "ally", label: "4", at: [49.7, 76.7] },
            { id: "a1", kind: "ally", label: "1", at: [45.5, 77.6] },
          ],
          arrows: [{ from: [24, 71.8], to: [46.5, 72.4] }],
        },
      ],
    },
  ],
};

export default pos2;
