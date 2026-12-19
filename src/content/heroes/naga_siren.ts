import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "naga_siren",
  role: "pos1",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who farms with images and puts fights to sleep. Mirror Image makes images that farm and fight, Ensnare holds a hero in a net, Rip Tide lowers armor around you and your images, and Song of the Siren puts every enemy near you to sleep.",
  curve: {
    early: 2,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Manta Style",
      why: "Common for more images and stats.",
    },
    {
      at: "Late game",
      what: "Butterfly and Eye of Skadi",
      why: "Common to hit harder and survive.",
    },
  ],
  teamfight: {
    target: "Their whole team, by splitting the fight.",
    position: "Behind your team; images in front.",
    commit: "Song of the Siren to stop their dive, let your team get ready, then Rip Tide and hit with images.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Rip Tide and images clear his.",
    },
    {
      hero: "bristleback",
      why: "Images hit his back.",
    },
  ],
  weakAgainst: [
    {
      hero: "earthshaker",
      why: "Echo Slam kills images.",
    },
    {
      hero: "medusa",
      why: "Split Shot hits all your images.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity after Song ends.",
    },
    {
      hero: "enigma",
      why: "Song then Black Hole.",
    },
  ],
  scenarios: [
    {
      id: "naga-song-save",
      title: "Song to save the team",
      situation: "30:00. Their team jumps on your team at your mid T2. Your team is not ready.",
      takeaway: "Song of the Siren puts everyone near you to sleep. Use it to stop a bad fight, then start it again on your terms.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Bad fight",
          text: "Five enemies jump on your team.",
          tokens: [
            {
              id: "ns",
              kind: "ally",
              at: [31, 65],
              hero: "naga_siren",
            },
            {
              id: "a2",
              kind: "ally",
              at: [34, 60],
              label: "2",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [37, 58],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [36, 61],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [38, 60],
            },
          ],
        },
        {
          title: "Song",
          text: "Song of the Siren. Everyone near you sleeps.",
          tokens: [
            {
              id: "ns",
              kind: "ally",
              at: [35, 61],
              hero: "naga_siren",
            },
          ],
          arrows: [
            {
              from: [31, 65],
              to: [35, 61],
            },
          ],
          focus: [36, 60],
        },
        {
          title: "Get ready",
          text: "Your team gets in place. When Song ends, they stun the group.",
          tokens: [
            {
              id: "a3",
              kind: "ally",
              at: [34, 57],
              label: "3",
            },
            {
              id: "a4",
              kind: "ally",
              at: [39, 63],
              label: "4",
            },
          ],
          focus: [37, 60],
        },
      ],
    },
  ],
};

export default hero;
