import type { RoleInput } from "@/schemas/guide.schema";

const pos3: RoleInput = {
  id: "pos3",
  pos: 3,
  name: "Offlane",
  tagline: "Survive the hard lane, then make space for your team.",
  summary:
    "You face the enemy carry and their support. You do not need to win the lane outright; you need experience, a few kills or denies, and to grow into the hero who starts fights.",
  mindset: [
    "Your lane is a success if the enemy carry farms less than they wanted, even if you farm little.",
    "Levels matter more than last hits for most offlaners.",
    "Making space means making the enemy look at you while your carry farms.",
  ],
  meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "7.41 creep changes affect lane equilibrium; 7.42 pulled creeps move slower away from lane." },
  phases: [
    {
      id: "laning",
      goals: [
        "Gain experience and survive.",
        "Pressure the enemy carry so they miss last hits.",
        "Hit your first big item (often Blink Dagger or an aura) on time.",
      ],
      doThis: [
        "Stand where you get experience even when you cannot last hit safely.",
        "Hit the enemy carry when they walk up for a last hit.",
        "Pull the nearby neutral camp yourself if the lane is too dangerous.",
      ],
      avoid: [
        "Dying twice in a row to the same two heroes; change your plan.",
        "Chasing into the enemy safe lane tower.",
        "Forgetting to watch the enemy mid's rune rotations.",
      ],
    },
    {
      id: "mid",
      goals: [
        "Start fights for your team.",
        "Take objectives: towers, Tormentor and Roshan when possible.",
        "Pull enemy attention away from your carry.",
      ],
      doThis: [
        "Push a lane far from your carry so the enemy has to deal with you there.",
        "Initiate on heroes your team can reach in time.",
        "Buy team items (Pipe, Crimson Guard, Vladmir's) when the game asks for them.",
      ],
      avoid: [
        "Jumping on an enemy before you know where their stuns are.",
        "Farming next to your carry and taking their gold.",
        "Starting a fight right before your carry's big item is ready.",
      ],
    },
    {
      id: "late",
      goals: [
        "Start the fight on the right target.",
        "Protect your carry and absorb the enemy's spells.",
        "Keep vision and pressure on side lanes.",
      ],
      doThis: [
        "Wait for the enemy's key spells to be used, then go in.",
        "Stand in front, so the enemy has to pass through you to reach your carry.",
        "Buy Black King Bar if the enemy can stun you before you initiate.",
      ],
      avoid: [
        "Jumping in alone with no follow-up.",
        "Using your big spell on one hero when it could hit five.",
        "Forgetting buyback gold.",
      ],
    },
  ],
  timings: [
    { at: "early", what: "Pull the camp next to your offlane tower when the lane is too hot.", why: "Safe experience and gold while the wave resets (7.42: pulled creeps walk slower away from lane)." },
    { at: "5:00", what: "First night.", why: "Night shrinks vision; good moment for aggressive plays with your support." },
    { at: "~12–15:00", what: "Your first initiation item timing.", why: "Blink Dagger or an aura is when you start fights instead of surviving them." },
    { at: "15:00", what: "First Tormentor spawns (7.42).", why: "Offlaners are great at taking it: tanky and usually near it." },
    { at: "day / night", what: "Roshan top pit by day, bottom pit by night (7.41).", why: "Push the lane on the same side before a Roshan attempt." },
  ],
  scenarios: [
    {
      id: "won-offlane-pressure",
      title: "We won the offlane — what's next?",
      situation: "10:00. The enemy carry is behind and farming under their tower. You and your Pos 4 are at full health.",
      takeaway: "A won offlane should take the enemy safe lane Tier 1 and push the carry into the jungle. That forces their supports to defend, which frees your whole team.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Siege the tower",
          text: "Push the wave under the enemy Tier 1 with your support. The enemy carry cannot farm under a tower while you are hitting it.",
          tokens: [
            { id: "o", kind: "ally", label: "3", at: [18.4, 18.5] },
            { id: "s4", kind: "ally", label: "4", at: [18.7, 18.2] },
            { id: "w", kind: "allyCreeps", at: [19.5, 17] },
            { id: "ec", kind: "enemy", label: "1", at: [26.2, 16.6] },
          ],
          focus: "direTopT1",
        },
        {
          title: "Carry runs to the jungle",
          text: "Tower down. The enemy carry moves to the jungle. Now place a ward at its entrance so your team sees them.",
          tokens: [
            { id: "ec", kind: "enemy", label: "1", at: "direJungle" },
            { id: "wd", kind: "ward", at: [35.1, 28.5] },
          ],
          arrows: [{ from: [26.2, 16.6], to: "direJungle", tone: "enemy" }],
        },
        {
          title: "Keep pressure on",
          text: "Push the next wave towards the Tier 2. Each minute they spend defending is a minute your carry farms freely.",
          tokens: [
            { id: "o", kind: "ally", label: "3", at: [40.7, 18] },
            { id: "w", kind: "allyCreeps", at: [45, 17] },
          ],
        },
      ],
    },
    {
      id: "lost-offlane-recover",
      title: "We lost the offlane — how do we recover?",
      situation: "7:00. The enemy carry and support keep you away from experience. You died twice.",
      takeaway: "Stay alive and get levels from safer places: your side of the lane, the pull camp, or the river. Then join your mid for a fight.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Stand back for experience",
          text: "Stay in experience range behind the wave. You do not need last hits to grow.",
          tokens: [
            { id: "o", kind: "ally", label: "3", at: [6.2, 30.9] },
            { id: "ec", kind: "enemy", label: "1", at: [13.2, 24.6] },
            { id: "e5", kind: "enemy", label: "5", at: [6.5, 16.6] },
            { id: "w", kind: "enemyCreeps", at: [11.8, 28.9] },
          ],
        },
        {
          title: "Pull your camp",
          text: "Pull the camp next to your Tier 1 into the lane. It resets the wave closer to your tower and gives you safe experience.",
          tokens: [{ id: "o", kind: "ally", label: "3", at: "radTriangle" }],
          arrows: [{ from: "radTriangle", to: [10.1, 34.7], dashed: true }],
        },
        {
          title: "Join a fight",
          text: "When your mid has a rune, join them for a fight in the river. Levels and gold from one fight can fix a lost lane.",
          tokens: [
            { id: "o", kind: "ally", label: "3", at: "runeTop" },
            { id: "m", kind: "ally", label: "2", at: [41.5, 47.7] },
          ],
          arrows: [{ from: "radTriangle", to: "runeTop" }],
        },
      ],
    },
    {
      id: "making-space",
      title: "What does 'making space' actually mean?",
      situation: "18:00. Your carry needs five more minutes for their key item. The enemy wants to fight.",
      takeaway: "Space is enemy attention. Show yourself on the far side of the map, push a wave, and leave before they arrive. They look at you, your carry farms.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Go where your carry is not",
          text: "Your carry farms your bottom jungle. You push the top lane hard.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: "radJungle" },
            { id: "o", kind: "ally", label: "3", at: [16.7, 10.7] },
            { id: "w", kind: "allyCreeps", at: [17.4, 13.9] },
          ],
        },
        {
          title: "Draw them in",
          text: "Three enemies rotate to kill you. You have a TP or an escape ready.",
          tokens: [
            { id: "e2", kind: "enemy", label: "2", at: [27.9, 27.9] },
            { id: "e4", kind: "enemy", label: "4", at: [26.2, 20.6] },
            { id: "e5", kind: "enemy", label: "5", at: [28.7, 24.5] },
          ],
          arrows: [
            { from: "midMeet", to: [27.9, 27.9], tone: "enemy" },
            { from: "direJungle", to: [26.2, 20.6], tone: "enemy" },
          ],
        },
        {
          title: "Leave, and count the time",
          text: "You escape. Three enemies spent 40 seconds on you: that is 40 seconds of free farm for your carry.",
          tokens: [{ id: "o", kind: "ally", label: "3", at: "radTopT2" }],
          arrows: [{ from: [16.7, 10.7], to: "radTopT2", dashed: true }],
        },
      ],
    },
  ],
};

export default pos3;
