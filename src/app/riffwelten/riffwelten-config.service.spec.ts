import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  RiffweltenConfigService,
  SEALIFE_CLASSES,
  SEALIFE_CLASS_LIMITS,
  SEALIFE_TYPES,
} from './riffwelten-config.service';

describe('RiffweltenConfigService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('selects ten unique tile types and follows each class limit', () => {
    const service = new RiffweltenConfigService();
    let randomValue = 0;
    vi.spyOn(Math, 'random').mockImplementation(() => {
      randomValue = (randomValue + 0.173) % 1;
      return randomValue;
    });

    for (let attempt = 0; attempt < 50; attempt += 1) {
      const result = service.randomizeSealifeTypes();
      const ids = result.map(({ id }) => id);
      const classCounts = result.reduce<Record<string, number>>((counts, type) => {
        counts[type.class] = (counts[type.class] ?? 0) + 1;
        return counts;
      }, {});

      expect(result).toHaveLength(10);
      expect(new Set(ids).size).toBe(10);
      expect(result.every((type) => SEALIFE_TYPES.some(({ id }) => id === type.id))).toBe(true);
      const classOrder = result.map(({ class: tileClass }) =>
        SEALIFE_CLASSES.indexOf(tileClass),
      );
      expect(classOrder).toEqual([...classOrder].sort((left, right) => left - right));
      expect(classCounts['F']).toBe(1);
      for (const [tileClass, limit] of Object.entries(SEALIFE_CLASS_LIMITS)) {
        expect(classCounts[tileClass] ?? 0).toBeLessThanOrEqual(limit);
      }
    }
  });
});
