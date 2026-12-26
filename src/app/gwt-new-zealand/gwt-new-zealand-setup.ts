import type { Tile } from '../models/tile.model';

export const NEUTRAL_BUILDINGS: readonly Tile[] = [
  { title: 'A', sides: [{ title: 'front' }] },
  { title: 'B', sides: [{ title: 'front' }] },
  { title: 'C', sides: [{ title: 'front' }] },
  { title: 'D', sides: [{ title: 'front' }] },
  { title: 'E', sides: [{ title: 'front' }] },
  { title: 'F', sides: [{ title: 'front' }] },
  { title: 'G', sides: [{ title: 'front' }] },
  { title: 'H', sides: [{ title: 'front' }] },
];

export const PLAYER_BUILDINGS: readonly Tile[] = [
  { title: '1', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '2', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '3', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '4', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '5', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '6', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '7', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '8', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '9', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '10', sides: [{ title: 'a' }, { title: 'b' }] },
];

const DECKBUILDING_MODULES = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
];

const HARBOR_MASTERS: readonly Tile[] = [
  {
    title: '1',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-01.png' },
    ],
  },
  {
    title: '2',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-02.png' },
    ],
  },
  {
    title: '3',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-03.png' },
    ],
  },
  {
    title: '4',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-04.png' },
    ],
  },
  {
    title: '5',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-05.png' },
    ],
  },
  {
    title: '6',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-06.png' },
    ],
  },
  {
    title: '7',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-07.png' },
    ],
  },
  {
    title: '8',
    sides: [
      { title: 'front', image: 'img/gwt-new-zealand/harbormaster-08.png' },
    ],
  },
];

export function getRandomNeutralBuildingOrder(): Tile[] {
  return shuffleArray(NEUTRAL_BUILDINGS);
}

export function getRandomHarborMasters(): Tile[] {
  return shuffleArray(HARBOR_MASTERS).slice(0, 5);
}

export function getRandomDeckbuildingModules(): string[] {
  return shuffleArray(DECKBUILDING_MODULES)
    .slice(0, 4)
    .sort((left, right) => Number(left) - Number(right));
}

export function getRandomPlayerBuildings(): Tile[] {
  return PLAYER_BUILDINGS.map((building) => ({
    ...building,
    sides: [building.sides[Math.floor(Math.random() * building.sides.length)]],
  }));
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}
