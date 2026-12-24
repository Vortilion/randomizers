import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { MatSelectChange } from '@angular/material/select';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalStorageService } from '../shared/local-storage.service';
import { RiffweltenComponent } from './riffwelten.component';

describe('RiffweltenComponent', () => {
  let component: RiffweltenComponent;
  let fixture: ComponentFixture<RiffweltenComponent>;

  afterEach(() => vi.restoreAllMocks());

  beforeEach(async () => {
    TestBed.overrideComponent(RiffweltenComponent, {
      set: {
        template: '',
      },
    });

    await TestBed.configureTestingModule({
      imports: [RiffweltenComponent],
      providers: [
        {
          provide: LocalStorageService,
          useValue: { getNumber: () => null, setNumber: () => undefined },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RiffweltenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('uses the correct number of copies for each player count', () => {
    component.playerCount.set(1);
    expect(component.sealifeTilesPerType()).toBe(2);
    expect(component.sealifeTileTotal()).toBe(20);
    expect(component.fishPerColor()).toBe(9);
    expect(component.fishTotal()).toBe(36);

    component.playerCount.set(2);
    expect(component.sealifeTilesPerType()).toBe(2);
    expect(component.fishPerColor()).toBe(14);
    expect(component.fishTotal()).toBe(56);

    component.playerCount.set(3);
    expect(component.sealifeTilesPerType()).toBe(3);
    expect(component.sealifeTileTotal()).toBe(30);
    expect(component.fishPerColor()).toBe(19);
    expect(component.fishTotal()).toBe(76);

    component.playerCount.set(4);
    expect(component.sealifeTilesPerType()).toBe(4);
    expect(component.sealifeTileTotal()).toBe(40);
    expect(component.fishPerColor()).toBe(24);
    expect(component.fishTotal()).toBe(96);
  });

  it('draws a starting player for multiplayer and hides it in solo mode', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.999);
    const selectedTypes = component.selectedTypes();
    for (const count of [2, 3, 4]) {
      component.onPlayerCountChange({ value: count } as MatSelectChange);
      expect(component.startingPlayer()).toBe(count);
      expect(component.selectedTypes()).toBe(selectedTypes);
    }

    random.mockReturnValue(0);
    component.randomizeSetup();
    expect(component.startingPlayer()).toBe(1);

    component.onPlayerCountChange({ value: 1 } as MatSelectChange);
    expect(component.startingPlayer()).toBeNull();
    component.randomizeSetup();
    expect(component.startingPlayer()).toBeNull();
  });
});
