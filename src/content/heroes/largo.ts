import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "largo",
  role: "pos3",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who plays songs for his team. Catchy Lick pulls a unit and removes buffs from enemies or debuffs from allies, Frogstomp drops froglings that keep stunning an area, Croak of Genius makes an ally's spells cheaper and echoes their damage, and Amphibian Rhapsody lets you play three songs to hurt, speed up or heal, as long as you play on the beat.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Phase Boots",
      why: "Pros buy them early to walk into fights.",
    },
    {
      at: "~19 min",
      what: "Kaya and Sange",
      why: "Pros buy it to cast more and stay alive.",
    },
    {
      at: "~31 min",
      what: "Black King Bar",
      why: "Pros buy it so you can keep playing in the middle of the fight.",
    },
  ],
  teamfight: {
    target: "The group: your songs hit everyone near you.",
    position: "In the middle of your team, so your songs reach them.",
    commit: "Frogstomp the group, Lick a hero back into it, then play Amphibian Rhapsody on the beat.",
  },
  strongAgainst: [
    {
      hero: "abaddon",
      why: "Catchy Lick takes his shield off.",
    },
    {
      hero: "omniknight",
      why: "Lick dispels his buffs.",
    },
  ],
  weakAgainst: [
    {
      hero: "silencer",
      why: "Global Silence stops your songs.",
    },
    {
      hero: "doom_bringer",
      why: "Doom ends your fight.",
    },
  ],
  synergies: [
    {
      hero: "invoker",
      why: "Croak of Genius echoes his big spells.",
    },
    {
      hero: "magnataur",
      why: "Frogstomp the group he holds.",
    },
  ],
  scenarios: [
    {
      id: "largo-lick-save",
      title: "Lick your ally out",
      situation: "23:00. Your carry is stunned at the edge of a fight near the bottom Roshan pit.",
      takeaway: "Catchy Lick on an ally removes debuffs and pulls them toward you. Save it for the ally they catch.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Your carry is caught",
          text: "Two enemies stun your carry.",
          tokens: [
            {
              id: "lg",
              kind: "ally",
              at: [60, 68],
              hero: "largo",
            },
            {
              id: "a1",
              kind: "ally",
              at: [64, 63],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [66, 61],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [67, 63],
            },
          ],
        },
        {
          title: "Lick",
          text: "Catchy Lick your carry. The stun is removed and they are pulled to you.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [61, 66],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [64, 63],
              to: [61, 66],
              tone: "ally",
            },
          ],
          focus: [61, 66],
        },
        {
          title: "Stomp the chasers",
          text: "Frogstomp where the enemies run after your carry.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [63, 64],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [64, 65],
            },
          ],
          arrows: [
            {
              from: [60, 68],
              to: [63, 64],
            },
          ],
          focus: [63, 64],
        },
      ],
    },
  ],
};

export default hero;
