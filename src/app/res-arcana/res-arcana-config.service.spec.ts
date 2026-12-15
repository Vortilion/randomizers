import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ResArcanaConfigService } from './res-arcana-config.service';

describe('ResArcanaConfigService', () => {
  let service: ResArcanaConfigService;

  beforeEach(() => {
    service = TestBed.inject(ResArcanaConfigService);
  });

  it('selects distinct Places of Power from both enabled expansions', () => {
    const places = service.randomizePlaces(true, true, 9);

    expect(places).toHaveLength(9);
    expect(new Set(places.map((place) => place.name)).size).toBe(9);
  });

  it('rejects a selection larger than the enabled tile pool', () => {
    expect(() => service.randomizePlaces(false, false, 6)).toThrow(RangeError);
  });
});
