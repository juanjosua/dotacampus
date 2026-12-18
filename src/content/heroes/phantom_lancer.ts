import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "phantom_lancer",
  role: "pos1",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A carry who fills the map with illusions. Spirit Lance slows and creates an illusion, Doppelganger hides you among copies, Phantom Rush charges at your target, and Juxtapose spawns more illusions as you attack.",
  curve: { early: 3, mid: 4, late: 5 },
  spikes: [
    { at: "~6 min", what: "Power Treads", why: "You can farm with your illusions and escape ganks with Doppelganger." },
    { at: "~17 min", what: "Diffusal Blade", why: "Your illusions burn mana; enemy spellcasters run dry." },
    { at: "~19 min", what: "Manta Style", why: "Even more illusions: enemies cannot tell which one is real." },
  ],
  teamfight: {
    target: "Supports and heroes without area damage; they cannot clear your illusions.",
    position: "In the middle of the fight once area stuns are used.",
    commit: "Doppelganger in, attack the back line, and let the illusions hide you.",
  },
  strongAgainst: [
    { hero: "morphling", why: "He cannot find you among the illusions to burst you." },
    { hero: "drow_ranger", why: "Illusions surround her from every side; she cannot kite them all." },
  ],
  weakAgainst: [
    { hero: "sand_king", why: "Sand Storm and Epicenter clear illusions in seconds." },
    { hero: "earthshaker", why: "Echo Slam gets stronger with every illusion near him." },
  ],
  synergies: [
    { hero: "lion", why: "Hex and Earth Spike hold targets while your illusions hit." },
    { hero: "bane", why: "Fiend's Grip keeps the carry still while you burn their mana." },
  ],
  scenarios: [
    {
      id: "pl-doppel-escape",
      title: "Doppelganger to escape a gank",
      situation: "12:00. You farm your jungle. Three enemies come out of the fog.",
      takeaway: "Doppelganger is your escape and your trick: send the copies one way and walk the other.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "They have you surrounded",
          text: "Three enemies close in. Running in a straight line will not work.",
          tokens: [
            { id: "pl", kind: "ally", hero: "phantom_lancer", at: "radJungle" },
            { id: "e2", kind: "enemy", label: "2", at: [57, 63] },
            { id: "e3", kind: "enemy", label: "3", at: [58, 70] },
            { id: "e4", kind: "enemy", label: "4", at: [49, 65] },
          ],
        },
        {
          title: "Split up",
          text: "Doppelganger: the copies run towards the river, you walk to your tower. The enemies chase the wrong one.",
          tokens: [{ id: "pl", kind: "ally", hero: "phantom_lancer", at: [60, 76] }],
          arrows: [{ from: "radJungle", to: [60, 76] }, { from: "radJungle", to: [52, 60], tone: "neutral", dashed: true }],
          focus: [60, 76],
        },
      ],
    },
  ],
};

export default hero;
