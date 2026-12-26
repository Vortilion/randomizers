// @vitest-environment jsdom
import '@angular/compiler';
import * as ngCore from '@angular/core';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatDialog } from '@angular/material/dialog';
import type { MatSelectChange } from '@angular/material/select';
import type { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GwtSecondEditionComponent } from './gwt-second-edition.component';
import { LocalStorageService } from '../shared/local-storage.service';

const breakpointObserverMock = {
  observe: () => of({ matches: false }),
};

const localStorageServiceMock = {
  get: vi.fn((key: string) => key === 'gwt2-playerCount' ? 4 : true),
  set: vi.fn(() => true),
};

const matDialogMock = {
  open: () => ({
    afterClosed: () => of(undefined),
  }),
};

const resolveComponentResources = (
  ngCore as typeof ngCore & {
    ɵresolveComponentResources: (resolver: (url: string) => Promise<string>) => Promise<void>;
  }
).ɵresolveComponentResources;

if (!TestBed.platform || !TestBed.ngModule) {
  getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting(), {
    errorOnUnknownElements: true,
    errorOnUnknownProperties: true,
  });
}

describe('SecondEditionComponent', () => {
  let component: GwtSecondEditionComponent;
  let fixture: ComponentFixture<GwtSecondEditionComponent>;

  afterEach(() => vi.restoreAllMocks());

  beforeEach(async () => {
    localStorageServiceMock.get.mockClear();
    localStorageServiceMock.set.mockClear();
    await resolveComponentResources(() => Promise.resolve(''));

    await TestBed.configureTestingModule({
      imports: [GwtSecondEditionComponent],
      providers: [
        { provide: BreakpointObserver, useValue: breakpointObserverMock },
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: MatDialog, useValue: matDialogMock },
      ],
    })
      .overrideComponent(GwtSecondEditionComponent, {
        set: {
          template: '',
          styles: [],
          styleUrl: undefined,
          styleUrls: [],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(GwtSecondEditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ignores stored settings and resets them on a new visit', () => {
    expect(component.playerCount()).toBe(2);
    expect(component.useRailsToTheNorth()).toBe(false);
    expect(component.useSimmental()).toBe(false);
    expect(component.useBrahman()).toBe(false);
    component.onPlayerCountChange({ value: 4 } as MatSelectChange);
    component.onExpansionChange({ checked: true } as MatSlideToggleChange);
    component.onVariantChange('useSimmental', { checked: true } as MatSlideToggleChange);
    expect(component.playerCount()).toBe(4);
    expect(component.randomStationMasters()).toHaveLength(7);
    expect(component.useSimmental()).toBe(true);
    expect(localStorageServiceMock.get).not.toHaveBeenCalled();
    expect(localStorageServiceMock.set).not.toHaveBeenCalled();

    fixture.destroy();
    fixture = TestBed.createComponent(GwtSecondEditionComponent);
    expect(fixture.componentInstance.playerCount()).toBe(2);
    expect(fixture.componentInstance.useRailsToTheNorth()).toBe(false);
    expect(fixture.componentInstance.useSimmental()).toBe(false);
    expect(fixture.componentInstance.randomStationMasters()).toHaveLength(5);
  });

  it('updates station masters when the expansion changes', () => {
    component.onExpansionChange({ checked: true } as MatSlideToggleChange);
    expect(component.randomStationMasters()).toHaveLength(7);
    component.randomizeSetup();
    expect(component.randomStationMasters()).toHaveLength(7);

    component.onExpansionChange({ checked: false } as MatSlideToggleChange);
    expect(component.randomStationMasters()).toHaveLength(5);
    expect(component.randomStationMasters().every(({ title }) => Number(title) <= 9)).toBe(true);
  });

  it('clears incompatible variants after the warning dialog', () => {
    vi.spyOn(component, 'openDialog').mockReturnValue(
      matDialogMock.open() as ReturnType<GwtSecondEditionComponent['openDialog']>,
    );
    component.onVariantChange('useSimmental', { checked: true } as MatSlideToggleChange);
    component.onVariantChange('useBrahman', { checked: true } as MatSlideToggleChange);
    expect(component.useSimmental()).toBe(false);
    expect(component.useBrahman()).toBe(false);
  });

  it('draws a starting player on count changes and on a new setup', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.999);
    for (const count of [4, 3, 2]) {
      component.onPlayerCountChange({ value: count } as MatSelectChange);
      expect(component.startingPlayer()).toBe(count);
    }

    random.mockReturnValue(0);
    component.randomizeSetup();
    expect(component.startingPlayer()).toBe(1);
  });
});
