import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "windrunner",
  role: "pos4",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A flexible hero who can support or carry. Shackleshot ties an enemy to a tree or another unit behind them, Powershot hits everything in a line, Windrun makes you fast and dodges attacks, and Focus Fire attacks one target very quickly.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Shackleshot", why: "A long stun if there is a tree or unit behind the target. Your lane gets kills." },
    { at: "~16 min", what: "Essence Distiller", why: "Pros buy it for mana and regen so they can keep casting." },
    { at: "~33 min", what: "Blink Dagger", why: "Blink to find the perfect Shackleshot angle." },
  ],
  teamfight: {
    target: "An enemy standing in front of a tree or next to another hero.",
    position: "To the side, where the target has something behind them.",
    commit: "Shackle first, Powershot through the line, then Focus Fire the stunned hero.",
  },
  strongAgainst: [
    { hero: "juggernaut", why: "Windrun makes his attacks miss." },
    { hero: "sniper", why: "Shackleshot and Focus Fire kill him before he moves." },
  ],
  weakAgainst: [
    { hero: "phantom_lancer", why: "Illusions block your shackle and powershot." },
  ],
  synergies: [
    { hero: "magnataur", why: "Enemies pulled together are easy to shackle to each other." },
    { hero: "witch_doctor", why: "A long shackle holds the target in Death Ward." },
  ],
  scenarios: [
    {
      id: "wr-shackle-to-tree",
      title: "Shackle them to a tree",
      situation: "6:00. The enemy support walks along the edge of the trees in your bottom lane.",
      takeaway: "Shackleshot needs something behind the target. Walk to the angle where the tree is directly behind them.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Find the angle",
          text: "The support stands in front of the trees. Walk so they are between you and the trees.",
          tokens: [
            { id: "wr", kind: "ally", hero: "windrunner", at: [74, 84] },
            { id: "e5", kind: "enemy", label: "5", at: [78, 77] },
            { id: "w", kind: "enemyCreeps", at: [77, 81] },
          ],
        },
        {
          title: "Shackle and hit",
          text: "Shackleshot ties them to the tree. Your carry and you hit them before it ends.",
          tokens: [{ id: "a1", kind: "ally", label: "1", at: [75, 80] }],
          arrows: [{ from: [74, 84], to: [78, 77] }],
          focus: [78, 77],
        },
      ],
    },
  ],
};

export default hero;
