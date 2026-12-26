// @vitest-environment jsdom
import '@angular/compiler';
import * as ngCore from '@angular/core';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { BreakpointObserver } from '@angular/cdk/layout';
import type { MatSelectChange } from '@angular/material/select';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GwtNewZealandComponent } from './gwt-new-zealand.component';
import { LocalStorageService } from '../shared/local-storage.service';

const breakpointObserverMock = {
  observe: () => of({ matches: false }),
};

const localStorageServiceMock = {
  getNumber: vi.fn(() => 4),
  setNumber: vi.fn(),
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

describe('GwtNewZealandComponent', () => {
  let component: GwtNewZealandComponent;
  let fixture: ComponentFixture<GwtNewZealandComponent>;

  afterEach(() => vi.restoreAllMocks());

  beforeEach(async () => {
    localStorageServiceMock.getNumber.mockClear();
    localStorageServiceMock.setNumber.mockClear();
    await resolveComponentResources(() => Promise.resolve(''));

    await TestBed.configureTestingModule({
      imports: [GwtNewZealandComponent],
      providers: [
        { provide: BreakpointObserver, useValue: breakpointObserverMock },
        { provide: LocalStorageService, useValue: localStorageServiceMock },
      ],
    })
      .overrideComponent(GwtNewZealandComponent, {
        set: {
          template: '',
          styles: [],
          styleUrl: undefined,
          styleUrls: [],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(GwtNewZealandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ignores stored player counts and resets the count on a new visit', () => {
    expect(component.playerCount()).toBe(2);
    component.onPlayerCountChange({ value: 4 } as MatSelectChange);
    expect(component.playerCount()).toBe(4);
    expect(localStorageServiceMock.getNumber).not.toHaveBeenCalled();
    expect(localStorageServiceMock.setNumber).not.toHaveBeenCalled();

    fixture.destroy();
    fixture = TestBed.createComponent(GwtNewZealandComponent);
    expect(fixture.componentInstance.playerCount()).toBe(2);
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
