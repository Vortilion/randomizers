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

export const STATION_MASTERS: readonly Tile[] = [
  {
    title: '1',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-01.png' },
    ],
  },
  {
    title: '2',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-02.png' },
    ],
  },
  {
    title: '3',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-03.png' },
    ],
  },
  {
    title: '4',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-04.png' },
    ],
  },
  {
    title: '5',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-05.png' },
    ],
  },
  {
    title: '6',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-06.png' },
    ],
  },
  {
    title: '7',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-07.png' },
    ],
  },
  {
    title: '8',
    sides: [
      { title: 'front', image: 'img/gwt-argentina/station-master-08.png' },
    ],
  },
];

export const CITIES: readonly Tile[] = [
  { title: 'Le Havre', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: 'Rotterdam', sides: [{ title: 'a' }, { title: 'b' }] },
  { title: 'Liverpool', sides: [{ title: 'a' }, { title: 'b' }] },
];

export function getRandomNeutralBuildingOrder(): Tile[] {
  return shuffleArray(NEUTRAL_BUILDINGS);
}

export function getRandomStationMasters(): Tile[] {
  const selection: Tile[] = [];
  const shuffledStationMasters = shuffleArray(STATION_MASTERS);

  for (let index = 0; index < 5; index += 1) {
    selection.push(shuffledStationMasters.pop() as Tile);
  }

  return selection;
}

export function getRandomPlayerBuildings(): Tile[] {
  const playerBuildings = JSON.parse(
    JSON.stringify(PLAYER_BUILDINGS),
  ) as Tile[];

  playerBuildings.forEach((playerBuilding: Tile) => {
    playerBuilding.sides.splice(
      Math.floor(Math.random() * playerBuilding.sides.length),
      1,
    );
  });

  return playerBuildings;
}

export function getRandomCities(): Tile[] {
  const cities = JSON.parse(JSON.stringify(CITIES)) as Tile[];

  cities.forEach((city: Tile) => {
    city.sides.splice(Math.floor(Math.random() * city.sides.length), 1);
  });

  return cities;
}

function shuffleArray(inArray: readonly Tile[]): Tile[] {
  const returnArray = inArray.slice();

  for (
    let swapIndex, currentValue, index = returnArray.length;
    index;
    swapIndex = Math.floor(Math.random() * index),
      currentValue = returnArray[--index],
      returnArray[index] = returnArray[swapIndex],
      returnArray[swapIndex] = currentValue
  );

  return returnArray;
}
