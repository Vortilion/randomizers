import { afterEach, vi } from 'vitest';
import * as setup from './gwt-second-edition-setup';

describe('Second Edition setup', () => {
  afterEach(() => vi.restoreAllMocks());

  describe('Data Arrays', () => {
    it('should have 7 neutral buildings', () => {
      expect(setup.NEUTRAL_BUILDINGS.length).toBe(7);
    });

    it('should have neutral buildings with correct structure', () => {
      setup.NEUTRAL_BUILDINGS.forEach((building) => {
        expect(building.title).toBeDefined();
        expect(building.sides).toBeDefined();
        expect(building.sides.length).toBeGreaterThan(0);
      });
    });

    it('should have 12 player buildings', () => {
      expect(setup.PLAYER_BUILDINGS.length).toBe(12);
    });

    it('should have player buildings with correct structure', () => {
      setup.PLAYER_BUILDINGS.forEach((building) => {
        expect(building.title).toBeDefined();
        expect(building.sides).toBeDefined();
        expect(building.sides.length).toBe(2);
      });
    });

    it('should have 9 station masters', () => {
      expect(setup.STATION_MASTERS.length).toBe(9);
    });

    it('should have station masters with correct structure', () => {
      setup.STATION_MASTERS.forEach((master) => {
        expect(master.title).toBeDefined();
        expect(master.sides).toBeDefined();
        expect(master.sides.length).toBe(1);
        expect(master.sides[0].image).toBeDefined();
      });
    });

    it('should have station masters with image paths', () => {
      setup.STATION_MASTERS.forEach((master, index) => {
        expect(master.sides[0].image).toBe(`img/gwt-second-edition/station-master-0${index + 1}.png`);
      });
    });
  });

  describe('getRandomNeutralBuildingOrder()', () => {
    it('should return an array', () => {
      const result = setup.getRandomNeutralBuildingOrder();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return 7 neutral buildings', () => {
      const result = setup.getRandomNeutralBuildingOrder();
      expect(result.length).toBe(7);
    });

    it('should contain all neutral buildings', () => {
      const result = setup.getRandomNeutralBuildingOrder();
      const titles = result.map((b) => b.title).sort();
      const expectedTitles = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

      expect(titles).toEqual(expectedTitles);
    });

    it('should not modify the original neutralBuildings array', () => {
      const originalTitles = setup.NEUTRAL_BUILDINGS.map((b) => b.title);

      setup.getRandomNeutralBuildingOrder();

      const currentTitles = setup.NEUTRAL_BUILDINGS.map((b) => b.title);
      expect(currentTitles).toEqual(originalTitles);
    });

    it('should return different orders on multiple calls', () => {
      const order1 = setup.getRandomNeutralBuildingOrder();

      // Convert to strings for comparison
      const str1 = order1.map((b) => b.title).join('');

      // With 7! = 5040 possible permutations, it's highly likely they'll be different
      // Running multiple times to increase probability
      let allSame = true;
      for (let i = 0; i < 5; i++) {
        const order = setup.getRandomNeutralBuildingOrder();
        const str = order.map((b) => b.title).join('');
        if (str !== str1) {
          allSame = false;
          break;
        }
      }

      // Note: theoretically possible but extremely unlikely
      expect(allSame).toBe(false);
    });
  });

  describe('getRandomStationMasters()', () => {
    it('should return an array', () => {
      const result = setup.getRandomStationMasters(false);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return exactly 5 station masters', () => {
      const result = setup.getRandomStationMasters(false);
      expect(result.length).toBe(5);
    });

    it('should return 7 unique station masters from both games with Rails to the North enabled', () => {
      const result = setup.getRandomStationMasters(true);
      const titles = result.map((master) => master.title);

      expect(result.length).toBe(7);
      expect(new Set(titles).size).toBe(7);
      expect(titles.every((title) => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'].includes(title))).toBe(true);
    });

    it('includes expansion station masters only when Rails to the North is enabled', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.55);

      const baseTitles = setup.getRandomStationMasters(false).map(({ title }) => title);
      const expandedTitles = setup.getRandomStationMasters(true).map(({ title }) => title);
      expect(baseTitles).not.toContain('10');
      expect(baseTitles).not.toContain('11');
      expect(expandedTitles).toContain('10');
      expect(expandedTitles).toContain('11');
    });

    it('should return unique station masters', () => {
      const result = setup.getRandomStationMasters(false);
      const titles = result.map((m) => m.title);
      const uniqueTitles = new Set(titles);

      expect(uniqueTitles.size).toBe(5);
    });

    it('should only return station masters from the available pool', () => {
      const result = setup.getRandomStationMasters(false);
      const availableTitles = setup.STATION_MASTERS.map((m) => m.title);

      result.forEach((master) => {
        expect(availableTitles).toContain(master.title);
      });
    });

    it('should not modify the original stationMasters array', () => {
      const originalLength = setup.STATION_MASTERS.length;
      const originalTitles = setup.STATION_MASTERS.map((m) => m.title).sort();

      setup.getRandomStationMasters(false);

      expect(setup.STATION_MASTERS.length).toBe(originalLength);
      const currentTitles = setup.STATION_MASTERS.map((m) => m.title).sort();
      expect(currentTitles).toEqual(originalTitles);
    });

    it('should return station masters with image property', () => {
      const result = setup.getRandomStationMasters(false);

      result.forEach((master) => {
        expect(master.sides[0].image).toBeDefined();
        expect(master.sides[0].image).toMatch(/^img\/gwt-second-edition\/station-master-\d{2}\.png$/);
      });
    });

    it('should return different selections on multiple calls', () => {
      const selection1 = setup.getRandomStationMasters(false);

      const str1 = selection1.map((m) => m.title).join('');

      // With C(9,5) = 126 possible combinations, likely to be different
      let allSame = true;
      for (let i = 0; i < 5; i++) {
        const selection = setup.getRandomStationMasters(false);
        const str = selection.map((m) => m.title).join('');
        if (str !== str1) {
          allSame = false;
          break;
        }
      }

      expect(allSame).toBe(false);
    });
  });

  describe('getRandomPlayerBuildings()', () => {
    it('should return an array', () => {
      const result = setup.getRandomPlayerBuildings();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return 12 player buildings', () => {
      const result = setup.getRandomPlayerBuildings();
      expect(result.length).toBe(12);
    });

    it('should contain all building titles', () => {
      const result = setup.getRandomPlayerBuildings();
      const titles = result
        .map((b) => b.title)
        .sort((a, b) => {
          return parseInt(a) - parseInt(b);
        });
      const expectedTitles = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

      expect(titles).toEqual(expectedTitles);
    });

    it('should have exactly 1 side per building', () => {
      const result = setup.getRandomPlayerBuildings();

      result.forEach((building) => {
        expect(building.sides.length).toBe(1);
      });
    });

    it('should not modify the original playerBuildings array', () => {
      const originalLength = setup.PLAYER_BUILDINGS.length;
      const originalSides = setup.PLAYER_BUILDINGS.map((b) => b.sides.length);

      setup.getRandomPlayerBuildings();

      expect(setup.PLAYER_BUILDINGS.length).toBe(originalLength);
      const currentSides = setup.PLAYER_BUILDINGS.map((b) => b.sides.length);
      expect(currentSides).toEqual(originalSides);
    });

    it('should remove either side a or side b', () => {
      const result = setup.getRandomPlayerBuildings();

      result.forEach((building) => {
        const sideTitle = building.sides[0].title;
        expect(['a', 'b']).toContain(sideTitle);
      });
    });

    it('should return both sides a and b across different calls', () => {
      const results = [];

      for (let i = 0; i < 20; i++) {
        const result = setup.getRandomPlayerBuildings();
        results.push(result);
      }

      // Check that both 'a' and 'b' appear across all results
      let hasSideA = false;
      let hasSideB = false;

      results.forEach((result) => {
        result.forEach((building) => {
          const sideTitle = building.sides[0].title;
          if (sideTitle === 'a') hasSideA = true;
          if (sideTitle === 'b') hasSideB = true;
        });
      });

      expect(hasSideA).toBe(true);
      expect(hasSideB).toBe(true);
    });

    it('should create independent copies of buildings', () => {
      const result1 = setup.getRandomPlayerBuildings();
      const result2 = setup.getRandomPlayerBuildings();

      // They should be different objects
      expect(result1).not.toBe(result2);
      expect(result1[0]).not.toBe(result2[0]);
    });
  });

  describe('Data Integrity', () => {
    it('should preserve all building properties during randomization', () => {
      const original = setup.NEUTRAL_BUILDINGS[0];
      const randomized = setup.getRandomNeutralBuildingOrder();
      const found = randomized.find((b) => b.title === original.title);

      expect(found).toBeDefined();
      expect(found?.title).toBe(original.title);
      expect(found?.sides).toEqual(original.sides);
    });

    it('should preserve station master properties', () => {
      const original = setup.STATION_MASTERS[0];
      const result = setup.getRandomStationMasters(false);
      const found = result.find((m) => m.title === original.title);

      if (found) {
        expect(found.title).toBe(original.title);
        expect(found.sides[0].image).toMatch(/^img\/gwt-second-edition\/station-master-/);
      }
    });
  });
});
