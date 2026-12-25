import { describe, expect, it } from 'vitest';
import { randomizePlaces } from './res-arcana-setup';

describe('randomizePlaces', () => {
  it('selects distinct Places of Power from both enabled expansions', () => {
    const places = randomizePlaces(true, true, 9);

    expect(places).toHaveLength(9);
    expect(new Set(places.map((place) => place.name)).size).toBe(9);
  });

  it('rejects a selection larger than the enabled tile pool', () => {
    expect(() => randomizePlaces(false, false, 6)).toThrow(RangeError);
  });
});
