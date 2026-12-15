import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GwtNewZealandConfigService } from './gwt-new-zealand-config.service';

describe('GwtNewZealandConfigService', () => {
  let service: GwtNewZealandConfigService;

  beforeEach(() => {
    service = new GwtNewZealandConfigService();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns each neutral building once without mutating its source', () => {
    const sourceTitles = service.neutralBuildings.map((tile) => tile.title);
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = service.getRandomNeutralBuildingOrder();

    expect(result).toHaveLength(8);
    expect(result.map((tile) => tile.title).sort()).toEqual(sourceTitles);
    expect(service.neutralBuildings.map((tile) => tile.title)).toEqual(sourceTitles);
  });

  it('selects five unique harbor masters and four sorted modules', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const harborMasters = service.getRandomHarborMasters();
    const modules = service.getRandomDeckbuildingModules();

    expect(harborMasters).toHaveLength(5);
    expect(new Set(harborMasters.map((tile) => tile.title)).size).toBe(5);
    expect(modules).toHaveLength(4);
    expect(modules).toEqual([...modules].sort((left, right) => Number(left) - Number(right)));
  });

  it('chooses one side per player building without changing the source', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const result = service.getRandomPlayerBuildings();

    expect(result).toHaveLength(10);
    expect(result.every((tile) => tile.sides.length === 1)).toBe(true);
    expect(service.playerBuildings.every((tile) => tile.sides.length === 2)).toBe(true);
  });
});
