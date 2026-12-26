import { afterEach, describe, expect, it, vi } from 'vitest';
import * as setup from './gwt-new-zealand-setup';

describe('New Zealand setup', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns each neutral building once without mutating its source', () => {
    const sourceTitles = setup.NEUTRAL_BUILDINGS.map((tile) => tile.title);
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = setup.getRandomNeutralBuildingOrder();

    expect(result).toHaveLength(8);
    expect(result.map((tile) => tile.title).sort()).toEqual(sourceTitles);
    expect(setup.NEUTRAL_BUILDINGS.map((tile) => tile.title)).toEqual(sourceTitles);
  });

  it('selects five unique harbor masters and four sorted modules', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const harborMasters = setup.getRandomHarborMasters();
    const modules = setup.getRandomDeckbuildingModules();

    expect(harborMasters).toHaveLength(5);
    expect(new Set(harborMasters.map((tile) => tile.title)).size).toBe(5);
    expect(modules).toHaveLength(4);
    expect(modules).toEqual([...modules].sort((left, right) => Number(left) - Number(right)));
  });

  it('chooses one side per player building without changing the source', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = setup.getRandomPlayerBuildings();

    expect(result).toHaveLength(10);
    expect(result.every((tile) => tile.sides.length === 1)).toBe(true);
    expect(setup.PLAYER_BUILDINGS.every((tile) => tile.sides.length === 2)).toBe(true);
  });
});
