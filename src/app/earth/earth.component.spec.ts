import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { EarthComponent } from './earth.component';

describe('EarthComponent', () => {
  beforeEach(async () => {
    TestBed.overrideComponent(EarthComponent, { set: { template: '' } });
    await TestBed.configureTestingModule({ imports: [EarthComponent] }).compileComponents();
  });

  it('uses the standard setup for solo and restores the multiplayer mode afterward', () => {
    const component = TestBed.createComponent(EarthComponent).componentInstance;
    component.setMode('advanced');
    component.setPlayerCount(1);

    expect(component.effectiveMode()).toBe('standard');
    expect(component.setup().players).toHaveLength(1);
    expect(component.setup().players[0].islands).toHaveLength(1);
    expect(component.setup().ecosystems).toHaveLength(2);

    component.randomizeSetup();
    expect(component.setup().players[0].ecosystems).toHaveLength(1);

    component.setPlayerCount(2);
    expect(component.effectiveMode()).toBe('advanced');
    expect(component.setup().players).toHaveLength(2);
    expect(component.setup().players[0].islands).toHaveLength(2);
  });
});
