import { patch as patches } from 'dotaconstants';

// Map backdrop definitions (size is in Dota units; offset in CSS percentages)
const maps = [
  // 7.23 and 7.29 backdrops dropped to keep the repo small; older replays use the 7.33 map
  {
    id: '7.33',
    size: 19134,
    backdrop: {
      size: 4700,
      offset: { x: -1.2, y: -0.3 },
    },
  },
  {
    id: '7.38',
    size: 19134,
    backdrop: {
      size: 4700,
      offset: { x: -1.2, y: -0.3 },
    },
  },
  {
    id: '7.40',
    size: 19134,
    backdrop: {
      size: 4700,
      offset: { x: -1.2, y: -0.3 },
    },
  },
];

// Holds list of patches (most recent first) augmented with date and map info
const patchesWithMap = [];

let currentIndex = 0;
for (const definition of patches) {
  const nextIndex = currentIndex + 1;
  const next = maps[nextIndex];

  if (definition.name === next?.id) {
    currentIndex = nextIndex;
  }

  patchesWithMap.unshift({
    ...definition,
    date: new Date(definition.date),
    map: maps[currentIndex],
  });
}

export default patchesWithMap;
