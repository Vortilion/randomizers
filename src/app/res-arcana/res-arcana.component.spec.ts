import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { MatSelectChange } from '@angular/material/select';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalStorageService } from '../shared/local-storage.service';
import { ResArcanaComponent } from './res-arcana.component';

describe('ResArcanaComponent', () => {
  let component: ResArcanaComponent;
  let fixture: ComponentFixture<ResArcanaComponent>;
  const savedValues = new Map<string, unknown>();
  const storage = {
    get: (key: string) => savedValues.get(key) ?? null,
    getNumber: (key: string) => {
      const value = savedValues.get(key);
      return typeof value === 'number' ? value : null;
    },
    set: vi.fn((key: string, value: unknown) => {
      savedValues.set(key, value);
      return true;
    }),
    setNumber: vi.fn((key: string, value: number) => {
      savedValues.set(key, value);
    }),
  };

  afterEach(() => vi.restoreAllMocks());

  beforeEach(async () => {
    savedValues.clear();
    storage.set.mockClear();
    storage.setNumber.mockClear();

    TestBed.overrideComponent(ResArcanaComponent, {
      set: {
        template: '',
      },
    });

    await TestBed.configureTestingModule({
      imports: [ResArcanaComponent],
      providers: [{ provide: LocalStorageService, useValue: storage }],
    }).compileComponents();

    fixture = TestBed.createComponent(ResArcanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('allows five players only when an expansion is enabled', () => {
    component.onExpansionChange('lux', true);

    expect(component.playerCountOptions().map((option) => option.value)).toEqual([
      2, 3, 4, 5,
    ]);
    expect(component.placesCount()).toBe(4);
    expect(component.monumentCount()).toBe(7);
  });

  it('reduces a saved five-player setup when all expansions are disabled', () => {
    savedValues.set('rar-useLuxEtTenebrae', true);
    savedValues.set('rar-playerCount', 5);

    fixture = TestBed.createComponent(ResArcanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.onExpansionChange('lux', false);

    expect(component.playerCount()).toBe(4);
    expect(storage.setNumber).toHaveBeenCalledWith('rar-playerCount', 4);
  });

  it('draws a starting player for the current player count and on a new setup', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.999);
    component.onExpansionChange('lux', true);
    for (const count of [2, 3, 4, 5]) {
      component.onPlayerCountChange({ value: count } as MatSelectChange);
      expect(component.startingPlayer()).toBe(count);
    }

    component.onExpansionChange('lux', false);
    expect(component.startingPlayer()).toBe(4);

    random.mockReturnValue(0);
    component.randomizeSetup();
    expect(component.startingPlayer()).toBe(1);
  });
});
