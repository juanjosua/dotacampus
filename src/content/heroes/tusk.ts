import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "tusk",
  role: "pos4",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A fast roaming support. Snowball lets you and allies roll in for ganks, Ice Shards traps enemies, and Walrus Punch launches them into the air.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Ice Shards + Snowball", why: "Strong early ganks." },
    { at: "Level 6", what: "Walrus Punch", why: "Big damage and stun for kills." },
    { at: "Mid game", what: "Blink Dagger or Force Staff", why: "Better initiation and saves." },
  ],
  teamfight: {
    target: "Enemies running away, or a key core.",
    position: "At the edge, ready to roll in with an ally.",
    commit: "Snowball with your core, then trap the target with Ice Shards.",
  },
  strongAgainst: [{ hero: "crystal_maiden", why: "Easy to reach and trap." }],
  weakAgainst: [{ hero: "lion", why: "Hex stops Snowball before it starts." }],
  synergies: [{ hero: "dragon_knight", why: "Snowball brings DK into range for Dragon Tail." }],
  scenarios: [
    {
      id: "tusk-snowball-gank",
      title: "Snowball gank with an ally",
      situation: "7:00. Your mid wants a rotation to the safe lane.",
      takeaway: "Pick up your ally in Snowball so you arrive together; the enemy sees two heroes at once.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Gather", text: "Stand next to your mid.", tokens: [{ id: "tu", kind: "ally", hero: "tusk", at: [53.9, 65.6] }, { id: "m", kind: "ally", label: "2", at: [57.7, 67.4] }, { id: "e3", kind: "enemy", label: "3", at: [77.8, 79.5] }] },
        { title: "Roll in", text: "Snowball onto the target, then Ice Shards to block escape.", tokens: [{ id: "tu", kind: "ally", hero: "tusk", at: [77.3, 80.2] }, { id: "m", kind: "ally", label: "2", at: [78.5, 82.5] }], arrows: [{ from: [53.9, 65.6], to: [77.3, 80.2] }], focus: [77.8, 79.5] },
      ],
    },
    {
      id: "tusk-ice-shards-trap",
      title: "Ice Shards: blocking the escape",
      situation: "15:00. An enemy runs through a narrow path in the jungle.",
      takeaway: "Throw Ice Shards ahead of the target so they are trapped between shards and your team.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Predict path", text: "The enemy flees down a narrow jungle path.", tokens: [{ id: "tu", kind: "ally", hero: "tusk", at: [40.7, 66.1] }, { id: "e2", kind: "enemy", label: "2", at: [46.6, 62.1] }], arrows: [{ from: [46.6, 62.1], to: [49.6, 57], tone: "enemy" }] },
        { title: "Trap", text: "Shards in front; your team catches up.", tokens: [{ id: "tu", kind: "ally", hero: "tusk", at: [45, 64] }], focus: [48.6, 58.5] },
      ],
    },
  ],
};

export default hero;
