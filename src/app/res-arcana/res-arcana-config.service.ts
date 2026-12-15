import { Injectable } from '@angular/core';
import type { PlaceOfPowerSide } from '../models/place-of-power-side.model';
import type { PlaceOfPowerTile } from '../models/place-of-power-tile.model';

const PLACE_OF_POWER_TILES: readonly PlaceOfPowerTile[] = [
  {
    sides: [
      { color: 'orange', name: 'sacred-grove' },
      { color: 'blue', name: 'alchemists-tower' },
    ],
    expansion: 'base',
  },
  {
    sides: [
      { color: 'orange', name: 'catacombs-of-the-dead' },
      { color: 'blue', name: 'sacrificial-pit' },
    ],
    expansion: 'base',
  },
  {
    sides: [
      { color: 'orange', name: 'cursed-forge' },
      { color: 'blue', name: 'dwarven-mines' },
    ],
    expansion: 'base',
  },
  {
    sides: [
      { color: 'orange', name: 'coral-castle' },
      { color: 'blue', name: 'sunken-reef' },
    ],
    expansion: 'base',
  },
  {
    sides: [
      { color: 'orange', name: 'dragons-lair' },
      { color: 'blue', name: 'sorcerers-bestiary' },
    ],
    expansion: 'base',
  },
  {
    sides: [
      { color: 'orange', name: 'dragon-aerie' },
      { color: 'blue', name: 'crystal-keep' },
    ],
    expansion: 'lux',
  },
  {
    sides: [
      { color: 'orange', name: 'temple-of-the-abyss' },
      { color: 'blue', name: 'gate-of-hell' },
    ],
    expansion: 'lux',
  },
  {
    sides: [
      { color: 'orange', name: 'mystical-menagerie' },
      { color: 'blue', name: 'alchemical-workshop' },
    ],
    expansion: 'perlae',
  },
  {
    sides: [
      { color: 'orange', name: 'blood-isle' },
      { color: 'blue', name: 'pearl-bed' },
    ],
    expansion: 'perlae',
  },
];

@Injectable({ providedIn: 'root' })
export class ResArcanaConfigService {
  randomizePlaces(
    useLuxEtTenebrae: boolean,
    usePerlaeImperii: boolean,
    count: number,
  ): PlaceOfPowerSide[] {
    const availableTiles = PLACE_OF_POWER_TILES.filter(
      (tile) =>
        tile.expansion === 'base' ||
        (tile.expansion === 'lux' && useLuxEtTenebrae) ||
        (tile.expansion === 'perlae' && usePerlaeImperii),
    );

    if (!Number.isInteger(count) || count < 0 || count > availableTiles.length) {
      throw new RangeError('The requested number of Places of Power is invalid.');
    }

    return this.shuffle(availableTiles)
      .slice(0, count)
      .map((tile) => tile.sides[Math.floor(Math.random() * tile.sides.length)]);
  }

  private shuffle<T>(items: readonly T[]): T[] {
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
}
