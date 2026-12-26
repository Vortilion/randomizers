import type { Tile } from '../models/tile.model';

export const NEUTRAL_BUILDINGS: readonly Tile[] = [
  { title: 'A', sides: [{ title: 'front' }] },
  { title: 'B', sides: [{ title: 'front' }] },
  { title: 'C', sides: [{ title: 'front' }] },
  { title: 'D', sides: [{ title: 'front' }] },
  { title: 'E', sides: [{ title: 'front' }] },
  { title: 'F', sides: [{ title: 'front' }] },
  { title: 'G', sides: [{ title: 'front' }] },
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
  { title: '11', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: '12', sides: [{ title: 'a' }, { title: 'b' }] },
];

export const STATION_MASTERS: readonly Tile[] = [
  {
    title: '1',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-01.png' },
    ],
  },
  {
    title: '2',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-02.png' },
    ],
  },
  {
    title: '3',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-03.png' },
    ],
  },
  {
    title: '4',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-04.png' },
    ],
  },
  {
    title: '5',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-05.png' },
    ],
  },
  {
    title: '6',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-06.png' },
    ],
  },
  {
    title: '7',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-07.png' },
    ],
  },
  {
    title: '8',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-08.png' },
    ],
  },
  {
    title: '9',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-09.png' },
    ],
  },
];

const EXPANSION_STATION_MASTERS: readonly Tile[] = [
  {
    title: '10',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-10.png' },
    ],
  },
  {
    title: '11',
    sides: [
      { title: 'front', image: 'img/gwt-second-edition/station-master-11.png' },
    ],
  },
];

export function getRandomNeutralBuildingOrder(): Tile[] {
  return shuffleArray(NEUTRAL_BUILDINGS);
}

export function getRandomStationMasters(useExpansion: boolean): Tile[] {
  const availableStationMasters = useExpansion
    ? [...STATION_MASTERS, ...EXPANSION_STATION_MASTERS]
    : STATION_MASTERS;
  const selectionCount = useExpansion ? 7 : 5;

  return shuffleArray(availableStationMasters).slice(0, selectionCount);
}

export function getRandomPlayerBuildings(): Tile[] {
  const playerBuildings = JSON.parse(
    JSON.stringify(PLAYER_BUILDINGS),
  ) as Tile[];

  playerBuildings.forEach((playerBuilding) => {
    playerBuilding.sides.splice(
      Math.floor(Math.random() * playerBuilding.sides.length),
      1,
    );
  });

  return playerBuildings;
}

function shuffleArray<T>(inArray: readonly T[]): T[] {
  const returnArray = inArray.slice();

  for (let index = returnArray.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const current = returnArray[index];
    returnArray[index] = returnArray[swapIndex];
    returnArray[swapIndex] = current;
  }

  return returnArray;
}
