import type { RoleInput } from "@/schemas/guide.schema";

const pos5: RoleInput = {
  id: "pos5",
  pos: 5,
  name: "Hard Support",
  tagline: "Protect the carry, own the vision, keep everyone alive.",
  summary:
    "You give up farm so your carry can have it. You make the safe lane safe, buy the wards and the regen, and in fights you are the save, the stun and the eyes of your team.",
  mindset: [
    "Your carry's farm is your score in lane.",
    "Vision wins fights before they start.",
    "Dying is fine if it buys your cores something. Dying for nothing is not.",
  ],
  meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "7.42: creeps pulled out of lane move up to 25% slower; pulls near safe Tier 1 are not affected." },
  phases: [
    {
      id: "laning",
      goals: [
        "Keep your carry safe and farming.",
        "Pull and stack to control the wave.",
        "Harass the enemy offlaner and deny their experience.",
      ],
      doThis: [
        "Pull the small camp when the wave is about to push into your tower.",
        "Stand between the enemy offlaner and your carry.",
        "Bring regen and share it with your carry.",
      ],
      avoid: [
        "Taking last hits from your carry.",
        "Leaving the lane when the enemy offlaner can kill your carry alone.",
        "Forgetting to buy a TP Scroll.",
      ],
    },
    {
      id: "mid",
      goals: [
        "Ward your side of the map so your carry can farm safely.",
        "Help your team take towers and the Tormentor.",
        "Remove enemy wards with sentries.",
      ],
      doThis: [
        "Ward where enemies come from, not just where you are.",
        "Carry a sentry ward and a Dust when the enemy has invisible heroes.",
        "Move with your mid and offlaner for fights.",
      ],
      avoid: [
        "Farming lanes your cores need.",
        "Placing wards alone deep in enemy territory.",
        "Standing in the front of a fight before your initiator goes in.",
      ],
    },
    {
      id: "late",
      goals: [
        "Keep vision around Roshan and high ground.",
        "Save cores with spells and items.",
        "Stay alive to help in the next fight.",
      ],
      doThis: [
        "Buy Glimmer Cape, Force Staff or Ghost Scepter.",
        "Ward a minute before a planned Roshan or high ground push.",
        "Keep buyback money when possible.",
      ],
      avoid: [
        "Spending all your gold on one expensive item instead of wards.",
        "Walking alone into the jungle without vision.",
        "Using your save before the enemy commits.",
      ],
    },
  ],
  timings: [
    { at: "0:00", what: "Place your first ward to protect your lane from the enemy pull or rotations.", why: "The first minutes decide who controls the lane." },
    { at: "early", what: "Pull the small camp next to your safe Tier 1.", why: "Keeps the wave near your tower and denies the enemy experience (7.42: these pulls are not slowed)." },
    { at: "xx:53", what: "Stack the jungle before each minute mark.", why: "Stacks give your carry fast gold later." },
    { at: "7:00", what: "Shrines of Wisdom start giving experience.", why: "Supports fall behind on levels; the shrine catches you up." },
    { at: "15:00", what: "First Tormentor (7.42).", why: "Ward it early; whoever controls the area takes it." },
  ],
  scenarios: [
    {
      id: "pull-and-stack",
      title: "Pull and stack in the safe lane",
      situation: "3:00. Your carry is farming. The wave is about to push into your tower.",
      takeaway: "Pulling resets the wave near your tower and gives your carry a safer lane. Stacking turns quiet minutes into future farm.",
      meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "7.42: pulls near the safe Tier 1 are not slowed." },
      steps: [
        {
          title: "Wave is going to push",
          text: "Our wave is bigger than theirs and will push to their tower. That's dangerous for the carry.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [76.1, 79] },
            { id: "s5", kind: "ally", label: "5", at: [73.8, 75.6] },
            { id: "w", kind: "allyCreeps", at: [76, 73.9] },
            { id: "ew", kind: "enemyCreeps", at: [79.1, 70.7] },
            { id: "e3", kind: "enemy", label: "3", at: [84.7, 75.2] },
          ],
        },
        {
          title: "Pull the camp",
          text: "Attack the small camp, then walk back so it follows you into the lane. Our creeps fight the neutrals instead of pushing.",
          tokens: [{ id: "s5", kind: "ally", label: "5", at: "radPull" }],
          arrows: [{ from: "radPull", to: [75, 79] }],
          focus: "radPull",
        },
        {
          title: "Stack before the minute",
          text: "Before the minute mark, pull a jungle camp away from its spawn. A new camp spawns on top; your carry clears both later.",
          tokens: [{ id: "s5", kind: "ally", label: "5", at: "radJungle" }],
          arrows: [{ from: "radPull", to: "radJungle", dashed: true }],
          focus: "radJungle",
        },
      ],
    },
    {
      id: "vision-before-roshan",
      title: "Vision before Roshan",
      situation: "22:00. It's daytime and your team wants Roshan in the top pit.",
      takeaway: "Start warding one minute before Roshan. Remove enemy wards around the pit, place yours on high ground, then commit.",
      meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "Roshan uses the top pit by day, bottom by night (7.41)." },
      steps: [
        {
          title: "Find their wards",
          text: "Use a sentry near likely ward spots around the top pit.",
          tokens: [
            { id: "s5", kind: "ally", label: "5", at: [33.3, 40.4] },
            { id: "se", kind: "sentry", at: [34.3, 39.6] },
            { id: "ew", kind: "ward", at: [25.9, 29.5] },
          ],
          focus: "roshTop",
        },
        {
          title: "Place your own vision",
          text: "Place observers on paths enemies will use. Now you see them coming.",
          tokens: [{ id: "wd", kind: "ward", at: [32.2, 29.6] }],
          remove: ["ew"],
        },
        {
          title: "Take Roshan",
          text: "The team hits Roshan while you watch the wards. If enemies appear, you call it early.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [33.5, 38.3] },
            { id: "o", kind: "ally", label: "3", at: [35.3, 36.5] },
            { id: "m", kind: "ally", label: "2", at: [31.6, 36.4] },
          ],
          focus: "roshTop",
        },
      ],
    },
    {
      id: "defend-high-ground",
      title: "Defending high ground",
      situation: "35:00. The enemy has the Aegis and is pushing your mid high ground.",
      takeaway: "Defend with vision and patience. Keep them from seeing up the ramp, save your cores, and fight only when they are inside your tower's range.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Clear their vision",
          text: "Deward the high ground so they push blind.",
          tokens: [
            { id: "s5", kind: "ally", label: "5", at: [24.6, 70.1] },
            { id: "se", kind: "sentry", at: [26.9, 67.9] },
            { id: "ew", kind: "ward", at: [29.6, 65.4] },
          ],
        },
        {
          title: "Wait for them to commit",
          text: "Let them come up into your tower and fountain range. Do not run down the ramp.",
          tokens: [
            { id: "e1", kind: "enemy", label: "1", at: [29.6, 65.4] },
            { id: "e3", kind: "enemy", label: "3", at: [31.5, 63.3] },
            { id: "e4", kind: "enemy", label: "4", at: [33.3, 61.6] },
          ],
          remove: ["ew"],
        },
        {
          title: "Save your cores, then counter",
          text: "When they dive, save your cores and stun the Aegis carrier. A won defense often means Roshan for your team.",
          tokens: [
            { id: "c", kind: "ally", label: "1", at: [22.9, 71.8] },
            { id: "m", kind: "ally", label: "2", at: [21.4, 69.7] },
          ],
          focus: [29.6, 65.4],
        },
      ],
    },
  ],
};

export default pos5;
