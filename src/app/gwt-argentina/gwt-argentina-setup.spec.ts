import { afterEach, describe, expect, it, vi } from 'vitest';

import * as setup from './gwt-argentina-setup';

describe('Argentina setup', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getRandomNeutralBuildingOrder', () => {
    it('should return shuffled neutral buildings without mutating source', () => {
      const sourceTitles = setup.NEUTRAL_BUILDINGS.map((tile) => tile.title);

      vi.spyOn(Math, 'random').mockReturnValue(0.5);
      const result = setup.getRandomNeutralBuildingOrder();

      expect(result).toHaveLength(setup.NEUTRAL_BUILDINGS.length);
      expect(result.map((tile) => tile.title).sort()).toEqual([...sourceTitles].sort());
      expect(setup.NEUTRAL_BUILDINGS.map((tile) => tile.title)).toEqual(sourceTitles);
      expect(result).not.toBe(setup.NEUTRAL_BUILDINGS);
    });
  });

  describe('getRandomStationMasters', () => {
    it('should select five unique station masters', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.1);

      const result = setup.getRandomStationMasters();
      const titles = result.map((tile) => tile.title);

      expect(result).toHaveLength(5);
      expect(new Set(titles).size).toBe(5);
      expect(setup.STATION_MASTERS).toHaveLength(8);
    });

    it('should not mutate station master source order', () => {
      const sourceTitles = setup.STATION_MASTERS.map((tile) => tile.title);

      vi.spyOn(Math, 'random').mockReturnValue(0.9);
      setup.getRandomStationMasters();

      expect(setup.STATION_MASTERS.map((tile) => tile.title)).toEqual(sourceTitles);
    });
  });

  describe('getRandomPlayerBuildings', () => {
    it('should return player buildings with exactly one side each and keep source intact', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0);

      const result = setup.getRandomPlayerBuildings();

      expect(result).toHaveLength(setup.PLAYER_BUILDINGS.length);
      expect(result.every((tile) => tile.sides.length === 1)).toBe(true);
      expect(setup.PLAYER_BUILDINGS.every((tile) => tile.sides.length === 2)).toBe(true);
    });

    it('should keep original player building side data by deep cloning', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.999);

      const result = setup.getRandomPlayerBuildings();

      expect(result.every((tile) => tile.sides[0].title === 'a')).toBe(true);
      expect(result[0]).not.toBe(setup.PLAYER_BUILDINGS[0]);
      expect(result[0].sides[0]).not.toBe(setup.PLAYER_BUILDINGS[0].sides[0]);
      expect(setup.PLAYER_BUILDINGS.every((tile) => tile.sides.map((side) => side.title).join(',') === 'a,b')).toBe(true);
    });
  });

  describe('getRandomCities', () => {
    it('should return cities with exactly one side each and keep source intact', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0);

      const result = setup.getRandomCities();

      expect(result).toHaveLength(setup.CITIES.length);
      expect(result.every((tile) => tile.sides.length === 1)).toBe(true);
      expect(setup.CITIES.every((tile) => tile.sides.length === 2)).toBe(true);
    });

    it('should support selecting second city side and keep originals untouched', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.999);

      const result = setup.getRandomCities();

      expect(result.every((tile) => tile.sides[0].title === 'a')).toBe(true);
      expect(result[0]).not.toBe(setup.CITIES[0]);
      expect(setup.CITIES.every((tile) => tile.sides.map((side) => side.title).join(',') === 'a,b')).toBe(true);
    });
  });
});
