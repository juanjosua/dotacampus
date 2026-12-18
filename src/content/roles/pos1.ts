import type { RoleInput } from "@/schemas/guide.schema";

const pos1: RoleInput = {
  id: "pos1",
  pos: 1,
  name: "Carry",
  tagline: "Farm efficiently, survive, then take over the game.",
  summary:
    "You are the team's late-game insurance. Your job is to turn the map's gold into items faster than anyone else, without dying, and to show up for the fights your items can win.",
  mindset: [
    "Every minute without farming is gold lost. Every death is gold and time lost twice.",
    "Your items decide when you fight, not your teammates' pings.",
    "Your team buys you time early; you pay them back with towers and Roshan later.",
  ],
  meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "Tormentor back to 15:00, siege waves every 2:30 after 30:00." },
  phases: [
    {
      id: "laning",
      goals: [
        "Last hit as many creeps as you can and deny the rest.",
        "Hit your first core item and boots without dying.",
        "Keep the wave close to your Tier 1 tower so the enemy offlaner has to walk into danger.",
      ],
      doThis: [
        "Count your last hits at 5:00 and 10:00 every game; it is the simplest way to see if you are improving.",
        "Pull or stack with your support when the wave is about to crash into your tower.",
        "Buy a Town Portal Scroll early and keep it; a TP is how you survive ganks and save your tower.",
        "Stop farming and back off when your lane's enemy mid or support goes missing.",
      ],
      avoid: [
        "Trading hits with the enemy offlaner if it costs you last hits.",
        "Pushing the wave past the river without vision.",
        "Fighting for a rune your mid is better suited to take.",
      ],
    },
    {
      id: "mid",
      goals: [
        "Farm in a loop: lane wave, then nearby jungle camps, then the next wave.",
        "Turn your lead into towers when your lane wave pushes on its own.",
        "Reach your fighting item (often Black King Bar) before the enemy's big teamfight heroes peak.",
      ],
      doThis: [
        "Farm the lanes closest to your team; let supports and the offlaner create space on the far side.",
        "Push a wave first, then farm the jungle while it crashes; it keeps enemies busy.",
        "Join a fight only if it is on your side of the map or you can win it with your current items.",
      ],
      avoid: [
        "Farming the enemy jungle without wards and without knowing where the enemy heroes are.",
        "Showing up late to a fight that is already lost; farm safely and protect the next objective instead.",
        "Holding gold you could have spent on the next item.",
      ],
    },
    {
      id: "late",
      goals: [
        "Be alive and in position when the big fight happens.",
        "Keep enough gold to buy back.",
        "Take Roshan and high ground with your team, not alone.",
      ],
      doThis: [
        "Push side lanes with a TP ready, then join your team before they start the fight.",
        "Fight next to your team; you are the damage, they are the reason you survive.",
        "Use the Aegis as the moment to push: it is a free extra life for exactly this.",
      ],
      avoid: [
        "Farming one more camp while your team fights without you.",
        "Diving high ground with no buyback.",
        "Showing yourself on the map alone when 3+ enemies are missing.",
      ],
    },
  ],
  timings: [
    { at: "0:00", what: "Tier 1 neutral items are available from the start (7.41).", why: "Grab the free item; it helps you last hit and survive in lane." },
    { at: "5:00", what: "First night begins; day and night swap every 5 minutes.", why: "Many heroes see less at night: be extra careful when pushing your lane." },
    { at: "every 5:00", what: "A siege creep (catapult) joins the wave until 30:00.", why: "Waves with a catapult push towers much faster; push them in, defend them out." },
    { at: "15:00", what: "First Tormentor spawns (7.42).", why: "If your team takes it, the Shard and the Horn are often worth a carry's 30 seconds." },
    { at: "day / night", what: "Roshan sits in the top pit by day and the bottom pit by night (7.41).", why: "Plan your farming route on the side of the map the fight will be on." },
    { at: "30:00", what: "Siege creeps join every 2:30 instead of every 5:00 (7.42).", why: "Side lanes push themselves harder late: assign someone to catch them." },
  ],
  scenarios: [
    {
      id: "won-lane-next-objective",
      title: "We won our lane — what now?",
      situation: "10:00. You have your first item, the enemy offlaner keeps dying and your support is at full health. The enemy Tier 1 is still up.",
      takeaway: "A won lane is only worth something if you turn it into a tower and a safer farm route. Push with your support, take the Tier 1, then move your farm forward.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Read the map first",
          text: "Your lane is pushed. Before going deeper, look for missing enemies: their mid and supports are visible elsewhere, so the tower is safe to hit.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: "botMeet" },
            { id: "s5", kind: "ally", label: "5", at: [74, 88] },
            { id: "e3", kind: "enemy", label: "3", at: [92, 66] },
            { id: "w1", kind: "allyCreeps", at: [84, 92] },
            { id: "e2", kind: "enemy", label: "2", at: "midMeet" },
          ],
          focus: "direBotT1",
        },
        {
          title: "Push the wave into the tower",
          text: "Clear the enemy wave fast so your creeps tank the tower. Your support zones the offlaner; you hit the tower while creeps take the aggro.",
          tokens: [
            { id: "w1", kind: "allyCreeps", at: [92, 64] },
            { id: "c", kind: "ally", label: "1", at: [90, 68] },
            { id: "s5", kind: "ally", label: "5", at: [88, 72] },
            { id: "e3", kind: "enemy", label: "3", at: [94, 50] },
          ],
          arrows: [{ from: "botMeet", to: [91, 66] }],
        },
        {
          title: "Tower down — move your farm",
          text: "With the Tier 1 gone your lane is safer and the enemy's is not. Farm your jungle and the next wave while your support places a ward on the high ground ahead.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: "radJungle" },
            { id: "s5", kind: "ally", label: "5", at: [80, 66] },
            { id: "wd", kind: "ward", at: [80, 62] },
          ],
          remove: ["w1", "e3"],
          arrows: [{ from: [90, 68], to: "radJungle", dashed: true }],
        },
      ],
    },
    {
      id: "lost-lane-recover",
      title: "We lost our lane — how do we recover?",
      situation: "8:00. The enemy offlaner and support zone you away from creeps. You are 2 levels behind and have died once.",
      takeaway: "When the lane is lost, stop paying for it with deaths. Take the safe gold: jungle camps, stacks and waves near your tower, and ask for help instead of forcing it.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "The lane is not farmable",
          text: "Two enemies stand over the wave. Every step forward risks a death that gives them even more.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [52, 90] },
            { id: "e3", kind: "enemy", label: "3", at: [64, 91] },
            { id: "e4", kind: "enemy", label: "4", at: [66, 86] },
            { id: "w", kind: "enemyCreeps", at: [61, 92] },
          ],
          focus: [64, 89],
        },
        {
          title: "Take the jungle instead",
          text: "Clear the camps behind your tower. They are safe gold and experience, and your support can stack them for you on the minute.",
          tokens: [{ id: "c", kind: "ally", label: "1", at: "radJungle" }],
          arrows: [{ from: [52, 90], to: "radJungle" }],
        },
        {
          title: "Catch the wave under your tower",
          text: "Let the wave come to you. Last hit it under your tower, then return to the jungle. Ping your mid for a rotation when the enemies overextend.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [58, 90] },
            { id: "w", kind: "enemyCreeps", at: [61, 92] },
            { id: "m", kind: "ally", label: "2", at: [55, 72] },
          ],
          arrows: [{ from: [55, 72], to: [63, 86], dashed: true }],
        },
      ],
    },
    {
      id: "high-ground-with-aegis",
      title: "How do we push high ground without throwing?",
      situation: "32:00. You just took Roshan and hold the Aegis. The enemy has buybacks and is waiting on high ground.",
      takeaway: "Push high ground with waves, vision and the Aegis — never three heroes alone. If the first push fails, take the outside objectives and come back.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Bring waves first",
          text: "Push all three lanes so creeps arrive at the enemy base together. Creeps absorb tower shots and make the defenders show themselves.",
          tokens: [
            { id: "t1", kind: "allyCreeps", at: [62, 8] },
            { id: "t2", kind: "allyCreeps", at: [66, 34] },
            { id: "t3", kind: "allyCreeps", at: [92, 36] },
            { id: "c", kind: "ally", label: "1", at: [62, 40] },
            { id: "a3", kind: "ally", label: "3", at: [58, 42] },
            { id: "a4", kind: "ally", label: "4", at: [60, 46] },
            { id: "a5", kind: "ally", label: "5", at: [56, 46] },
            { id: "a2", kind: "ally", label: "2", at: [64, 44] },
          ],
        },
        {
          title: "Vision, then the tower",
          text: "Support wards the high ground and uses a sentry. Only then the team walks up. The Aegis holder goes in first.",
          tokens: [
            { id: "wd", kind: "ward", at: [72, 26] },
            { id: "c", kind: "ally", label: "1", at: [70, 30] },
            { id: "a3", kind: "ally", label: "3", at: [66, 30] },
            { id: "e1", kind: "enemy", label: "1", at: [80, 20] },
            { id: "e5", kind: "enemy", label: "5", at: [78, 26] },
          ],
          focus: "direMidT3",
        },
        {
          title: "Take what you can, then leave",
          text: "One barracks and out is a good push. If enemies buy back and you have no Aegis left, retreat and come back with the next waves.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [62, 40] },
            { id: "a3", kind: "ally", label: "3", at: [58, 42] },
          ],
          arrows: [{ from: [70, 30], to: [60, 42], dashed: true }],
        },
      ],
    },
  ],
};

export default pos1;
