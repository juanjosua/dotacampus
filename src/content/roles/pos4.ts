import type { RoleInput } from "@/schemas/guide.schema";

const pos4: RoleInput = {
  id: "pos4",
  pos: 4,
  name: "Soft Support",
  tagline: "Roam, gank, and set up kills all over the map.",
  summary:
    "You help your offlaner win their lane, then move around the map to create kills and vision. You get a bit more farm than the Pos 5, so you often carry a key initiation item.",
  mindset: [
    "Your value is in movement: a support standing still in one lane helps one hero.",
    "A gank needs three things: a target out of position, a path out of sight, and a stun.",
    "Your items help the team first: Smoke, Wards, Force Staff, Glimmer Cape.",
  ],
  meta: { patch: "7.42", lastUpdated: "2026-12-18", patchNotesSummary: "Invisibility runes give Disguise in 7.42; Tormentor at 15:00." },
  phases: [
    {
      id: "laning",
      goals: [
        "Help your offlaner get experience and pressure the enemy carry.",
        "Stack camps for your mid and carry.",
        "Rotate for runes and kills when your lane is safe.",
      ],
      doThis: [
        "Hit the enemy carry when they go for last hits.",
        "Stack the nearest camp just before each minute mark (around xx:53).",
        "Check the enemy mid's health: if it is low, rotate there with a rune.",
      ],
      avoid: [
        "Leaving your offlaner alone in a 1v3.",
        "Taking last hits away from your core.",
        "Walking into the river without a ward when the enemy support is missing.",
      ],
    },
    {
      id: "mid",
      goals: [
        "Gank the lanes where enemies are pushed out.",
        "Place offensive wards around enemy jungle and towers.",
        "Buy and use Smoke of Deceit with your cores.",
      ],
      doThis: [
        "Ward where the enemy carry farms, not where they already have vision.",
        "Rotate with your mid after each power rune.",
        "Buy Force Staff, Glimmer Cape or Blink depending on your hero's job.",
      ],
      avoid: [
        "Farming alone far from your team.",
        "Rotating to a lane whose enemy is under their own tower.",
        "Dying while carrying the only Smoke or Gem.",
      ],
    },
    {
      id: "late",
      goals: [
        "Find enemies before fights start.",
        "Save your cores with your items and spells.",
        "Keep the map warded around Roshan and high ground.",
      ],
      doThis: [
        "Stand at the edge of the fight where you can reach your carry with a save.",
        "Ward in pairs: one observer and one sentry for safety.",
        "Use your stun on the enemy's most dangerous hero.",
      ],
      avoid: [
        "Being the first hero the enemy sees in an unwarded area.",
        "Holding gold you could spend on wards or a save item.",
        "Starting fights alone without your initiator.",
      ],
    },
  ],
  timings: [
    { at: "xx:53", what: "Stack: pull a neutral camp out just before each minute.", why: "Camps respawn on the minute if empty; stacked camps feed your cores." },
    { at: "6:00", what: "First power rune.", why: "Rotate with your mid; a rune makes ganks much easier." },
    { at: "7:00", what: "Shrines of Wisdom start giving experience.", why: "Taking the shrine keeps your levels up without farm." },
    { at: "~12:00", what: "Smoke gank window.", why: "Enemy cores start farming jungles; a Smoke of Deceit can catch them." },
    { at: "15:00", what: "First Tormentor (7.42).", why: "Ward the Tormentor area a minute before; vision decides who gets it." },
  ],
  scenarios: [
    {
      id: "rotation-gank-mid",
      title: "How do I gank mid without being seen?",
      situation: "7:00. The enemy mid is pushed up and low on mana. Your offlane is safe for 30 seconds.",
      takeaway: "Approach through the trees, not the river path. Tell your mid your timing so they can trade aggressively as you arrive.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Leave the lane quietly",
          text: "Wait until your offlaner pushes the wave. Then walk through your jungle, out of the enemy's vision.",
          tokens: [
            { id: "s4", kind: "ally", label: "4", at: [11.9, 33.3] },
            { id: "o", kind: "ally", label: "3", at: [15.4, 30.6] },
            { id: "m", kind: "ally", label: "2", at: [44.5, 52.8] },
            { id: "em", kind: "enemy", label: "2", at: [46.3, 51.9] },
          ],
        },
        {
          title: "Approach from the side",
          text: "Come from behind the enemy mid using the trees. Ping 'on my way' so your mid stays in lane.",
          tokens: [{ id: "s4", kind: "ally", label: "4", at: [40.7, 49.1] }],
          arrows: [{ from: [11.9, 33.3], to: [27, 46.7] }, { from: [27, 46.7], to: [40.7, 49.1] }],
        },
        {
          title: "Stun, then commit",
          text: "Stun first, your mid follows. If the enemy has an escape, wait for it to be used before using your second disable.",
          tokens: [{ id: "s4", kind: "ally", label: "4", at: [43.9, 49.1] }],
          focus: [46.3, 51.9],
        },
      ],
    },
    {
      id: "lost-lane-stack-ward",
      title: "Our lane is lost — what can I still do?",
      situation: "8:00. Your offlane lane is lost and the enemy carry is way ahead.",
      takeaway: "When you cannot win the lane, win the map: stack for your cores, ward the enemy jungle, and rotate to lanes that can be won.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Stack the triangle",
          text: "Stack the camps near your offlane tower. Your offlaner can clear them later for a fast catch-up.",
          tokens: [
            { id: "s4", kind: "ally", label: "4", at: "radTriangle" },
            { id: "o", kind: "ally", label: "3", at: [17.1, 37.8] },
          ],
          focus: "radTriangle",
        },
        {
          title: "Ward where they farm",
          text: "Place an observer ward where the enemy carry will farm next. Knowledge of their position is what lets your team play safely.",
          tokens: [
            { id: "wd", kind: "ward", at: [44.9, 33.1] },
            { id: "s4", kind: "ally", label: "4", at: [43.2, 35.5] },
          ],
          arrows: [{ from: "radTriangle", to: [43.2, 35.5] }],
        },
        {
          title: "Find a lane to win",
          text: "Rotate to the safe lane where your carry and support can make a 3v2. A won lane elsewhere makes up for the one you lost.",
          tokens: [{ id: "s4", kind: "ally", label: "4", at: [74.2, 75.5] }],
          arrows: [{ from: [43.2, 35.5], to: [74.2, 75.5], dashed: true }],
        },
      ],
    },
    {
      id: "smoke-gank",
      title: "Smoke of Deceit: when and how?",
      situation: "14:00. The enemy offlaner farms their jungle alone. Your mid and offlaner are close by.",
      takeaway: "Smoke near your team, walk around wards, and aim for a hero who is alone and far from their tower. After the kill, take a nearby objective.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        {
          title: "Gather and smoke",
          text: "Meet in a safe spot. Smoke once everyone is in range.",
          tokens: [
            { id: "s4", kind: "ally", label: "4", at: [42.2, 51.5] },
            { id: "m", kind: "ally", label: "2", at: [44.2, 52.9] },
            { id: "o", kind: "ally", label: "3", at: [40.9, 52.6] },
            { id: "sm", kind: "smoke", at: [42.5, 52] },
          ],
        },
        {
          title: "Walk around their vision",
          text: "Avoid the river path where wards usually are. Go through trees towards the target.",
          tokens: [
            { id: "ew", kind: "ward", at: [48.9, 46.8] },
            { id: "e3", kind: "enemy", label: "3", at: "direTriangle" },
          ],
          arrows: [{ from: [42.5, 52], to: [56.2, 53.7] }, { from: [56.2, 53.7], to: [68.4, 54.3] }],
        },
        {
          title: "Kill and cash out",
          text: "Catch the target, then hit the nearest tower or the Tormentor before the enemy can regroup.",
          tokens: [
            { id: "s4", kind: "ally", label: "4", at: [68.4, 52.6] },
            { id: "m", kind: "ally", label: "2", at: [71.1, 50.9] },
            { id: "o", kind: "ally", label: "3", at: [70.2, 54.4] },
          ],
          remove: ["sm", "e3"],
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default pos4;
