import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { beforeEach, describe, expect, it } from 'vitest';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import {
  FACTION_TRANSLATION_KEYS,
  SOLO_COMMANDERS,
  SOLO_COMMANDER_TRANSLATION_KEYS,
  SOLO_DIFFICULTIES,
} from './andromedas-edge-setup';
import { AndromedasEdgeComponent } from './andromedas-edge.component';

describe('AndromedasEdgeComponent', () => {
  beforeEach(async () => {
    TestBed.overrideComponent(AndromedasEdgeComponent, { set: { template: '' } });
    await TestBed.configureTestingModule({ imports: [AndromedasEdgeComponent] }).compileComponents();
  });

  it('updates the setup when switching between solo and multiplayer', () => {
    const component = TestBed.createComponent(AndromedasEdgeComponent).componentInstance;
    component.setPlayerCount(1);
    expect(component.setup().players).toHaveLength(1);
    expect(component.setup().soloCommander).not.toBeNull();
    expect(component.setup().startingPlayer).toBeNull();

    component.setPlayerCount(4);
    expect(component.setup().players).toHaveLength(4);
    expect(component.setup().soloCommander).toBeNull();
    expect(component.setup().startingPlayer).not.toBeNull();
  });
});

  describe('AndromedasEdgeComponent setup instructions', () => {
    beforeEach(async () => {
      TestBed.overrideComponent(PageHeaderComponent, { set: { template: '' } });
      TestBed.overrideComponent(PageFooterComponent, { set: { template: '' } });
      await TestBed.configureTestingModule({
        imports: [AndromedasEdgeComponent],
        providers: [
          provideRouter([]),
          provideTransloco({ config: { availableLangs: ['de'], defaultLang: 'de', prodMode: true } }),
        ],
      }).compileComponents();
      TestBed.inject(TranslocoService).setTranslation({
        'andromedas-edge': {
          'solo-difficulty': 'Difficulty',
          'solo-difficulties': {
            'rank-1': 'Rank 1',
            'rank-2': 'Rank 2',
            'rank-3': 'Rank 3',
          },
          'solo-commander-rank': 'Rank {{difficulty}}',
          'solo-commanders': Object.fromEntries(
            Object.values(SOLO_COMMANDER_TRANSLATION_KEYS).map((key) => [key, `Localized ${key}`]),
          ),
          factions: Object.fromEntries(
            Object.values(FACTION_TRANSLATION_KEYS).map((key) => [key, `Localized ${key}`]),
          ),
          'board-sectors': '{{planets}} planets',
          'station-scores': 'multiplayer scores',
        },
      }, 'de');
    });

    it('shows the correct planet count and solo-only instructions for each player count', () => {
      const fixture = TestBed.createComponent(AndromedasEdgeComponent);
      const element = fixture.nativeElement as HTMLElement;

      for (const [players, planets] of [[1, 4], [2, 4], [3, 6], [4, 8]]) {
        fixture.componentInstance.setPlayerCount(players);
        fixture.detectChanges();

        expect(element.querySelector('#board-setup-heading')?.parentElement?.textContent)
          .toContain(`${planets} planets`);
        expect(element.querySelector('#collective-setup-heading') !== null).toBe(players === 1);
        expect(element.querySelector('#station-setup-heading')?.parentElement?.textContent?.includes('multiplayer scores'))
          .toBe(players !== 1);
      }
    });

    it('shows and applies the solo difficulty selector only for one player', () => {
      const fixture = TestBed.createComponent(AndromedasEdgeComponent);
      const component = fixture.componentInstance;
      const element = fixture.nativeElement as HTMLElement;

      component.setPlayerCount(1);
      fixture.detectChanges();
      expect(element.querySelectorAll('mat-select')).toHaveLength(2);

      for (const difficulty of SOLO_DIFFICULTIES) {
        component.setSoloDifficulty(difficulty);
        fixture.detectChanges();
        expect(element.textContent).toContain(`Rank ${difficulty}`);
        const commander = component.setup().soloCommander;
        expect(SOLO_COMMANDERS[difficulty]).toContain(commander);
        if (commander === null) {
          throw new Error('Solo setup must include a commander.');
        }
        expect(element.textContent).toContain(`Localized ${SOLO_COMMANDER_TRANSLATION_KEYS[commander]}`);
      }

      component.setPlayerCount(2);
      fixture.detectChanges();
      expect(element.querySelectorAll('mat-select')).toHaveLength(1);
    });

    it('displays faction names using their translated names', () => {
      const fixture = TestBed.createComponent(AndromedasEdgeComponent);
      const component = fixture.componentInstance;
      const element = fixture.nativeElement as HTMLElement;

      component.setPlayerCount(4);
      fixture.detectChanges();

      const displayedFactions = Array.from(
        element.querySelectorAll('.faction-list li'),
        (item) => item.textContent?.trim(),
      );
      const expectedFactions = component.setup().players.flat().map(
        (faction) => `Localized ${FACTION_TRANSLATION_KEYS[faction]}`,
      );
      expect(displayedFactions).toEqual(expectedFactions);
    });
  });
