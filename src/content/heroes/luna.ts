import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "luna",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A ranged carry who farms and fights with bouncing attacks. Lucent Beam stuns, Moon Glaives bounce your attacks between enemies, Lunar Orbit circles you with glaives that hit enemies around you, and Eclipse calls down beams on everything nearby.",
  curve: { early: 3, mid: 4, late: 4 },
  spikes: [
    { at: "~10 min", what: "Mask of Madness", why: "Pros rush it: bouncing glaives and fast attacks clear waves in a few seconds." },
    { at: "~17 min", what: "Manta Style", why: "Illusions with glaives: you push and fight at the same time." },
    { at: "~24 min", what: "Black King Bar", why: "Eclipse in the middle of a fight without being stunned." },
  ],
  teamfight: {
    target: "Groups: your glaives bounce between enemies standing close.",
    position: "At attack range behind your team, moving in for Eclipse.",
    commit: "Lucent Beam the first diver, attack the group, Eclipse when they come close.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Glaives and Eclipse clear his illusions." },
    { hero: "crystal_maiden", why: "She cannot escape Lucent Beam and Eclipse." },
  ],
  weakAgainst: [
    { hero: "axe", why: "Berserker's Call catches you in the middle." },
    { hero: "phantom_assassin", why: "She jumps on you and you die before your damage adds up." },
  ],
  synergies: [
    { hero: "magnataur", why: "Grouped enemies take every glaive bounce." },
    { hero: "warlock", why: "Fatal Bonds makes every glaive hit several heroes." },
  ],
  scenarios: [
    {
      id: "luna-push-with-glaives",
      title: "Push a lane fast with glaives",
      situation: "18:00. Your team is ahead. The enemy is fighting top. The bottom lane is empty.",
      takeaway: "Luna's glaives make you the fastest pusher. Take towers while the enemy is busy somewhere else.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Meet the wave",
          text: "Clear the enemy wave with your glaives and walk with your creeps.",
          tokens: [
            { id: "lu", kind: "ally", hero: "luna", at: [80.5, 72] },
            { id: "w", kind: "allyCreeps", at: [80.5, 68] },
          ],
        },
        {
          title: "Hit the tower",
          text: "Your creeps tank the tower. Hit it with them; leave once the enemy shows on the map.",
          tokens: [{ id: "lu", kind: "ally", hero: "luna", at: [80.5, 64.5] }],
          arrows: [{ from: [80.5, 72], to: [80.5, 64.5] }],
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default hero;
