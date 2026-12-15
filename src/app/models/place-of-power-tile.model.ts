import type { PlaceOfPowerSide } from './place-of-power-side.model';

export interface PlaceOfPowerTile {
  sides: readonly [PlaceOfPowerSide, PlaceOfPowerSide];
  expansion: 'base' | 'lux' | 'perlae';
}
