import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { LocalStorageService } from '../shared/local-storage.service';
import { RiffweltenComponent } from './riffwelten.component';

describe('RiffweltenComponent', () => {
  let component: RiffweltenComponent;
  let fixture: ComponentFixture<RiffweltenComponent>;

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
});
