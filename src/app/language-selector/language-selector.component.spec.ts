import { TestBed } from '@angular/core/testing';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalStorageService } from '../shared/local-storage.service';
import { LanguagePreferenceService } from './language-preference.service';
import { LanguageSelectorComponent } from './language-selector.component';

describe('LanguageSelectorComponent', () => {
  let transloco: TranslocoService;
  let preference: LanguagePreferenceService;
  let storage: LocalStorageService;
  let originalLanguage: string | null;

  beforeEach(async () => {
    originalLanguage = localStorage.getItem('language');
    localStorage.removeItem('language');
    vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['de-DE']);

    TestBed.overrideComponent(LanguageSelectorComponent, {
      set: { template: '' },
    });
    await TestBed.configureTestingModule({
      imports: [LanguageSelectorComponent],
      providers: [
        provideTransloco({
          config: {
            availableLangs: ['de', 'en', 'pl'],
            defaultLang: 'en',
          },
        }),
      ],
    }).compileComponents();

    transloco = TestBed.inject(TranslocoService);
    preference = TestBed.inject(LanguagePreferenceService);
    storage = TestBed.inject(LocalStorageService);
  });

  afterEach(() => {
    if (originalLanguage === null) {
      localStorage.removeItem('language');
    } else {
      localStorage.setItem('language', originalLanguage);
    }
    vi.restoreAllMocks();
  });

  it('restores a supported saved language instead of the browser language', () => {
    localStorage.setItem('language', 'pl');
    preference.initialize();

    const selector = TestBed.createComponent(LanguageSelectorComponent).componentInstance;
    expect(transloco.getActiveLang()).toBe('pl');
    expect(selector.activeLang()).toBe('pl');
  });

  it('keeps choices across selector recreation and restores them on initialization', () => {
    preference.initialize();
    const dashboard = TestBed.createComponent(LanguageSelectorComponent);
    dashboard.componentInstance.changeLanguage('en');
    expect(localStorage.getItem('language')).toBe('en');
    dashboard.destroy();

    const randomizer = TestBed.createComponent(LanguageSelectorComponent);
    expect(randomizer.componentInstance.activeLang()).toBe('en');
    randomizer.componentInstance.changeLanguage('pl');
    randomizer.destroy();

    const newDashboard = TestBed.createComponent(LanguageSelectorComponent);
    expect(newDashboard.componentInstance.activeLang()).toBe('pl');
    expect(localStorage.getItem('language')).toBe('pl');

    transloco.setActiveLang('de');
    preference.initialize();
    expect(newDashboard.componentInstance.activeLang()).toBe('pl');
  });

  it('keeps simultaneously mounted selectors synchronized', () => {
    preference.initialize();
    const first = TestBed.createComponent(LanguageSelectorComponent).componentInstance;
    const second = TestBed.createComponent(LanguageSelectorComponent).componentInstance;

    first.changeLanguage('en');
    expect(second.activeLang()).toBe('en');
    second.changeLanguage('pl');
    expect(first.activeLang()).toBe('pl');
  });

  it('uses and saves the browser language only when no preference exists', () => {
    preference.initialize();
    expect(transloco.getActiveLang()).toBe('de');
    expect(localStorage.getItem('language')).toBe('de');

    vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['pl-PL']);
    preference.initialize();
    expect(transloco.getActiveLang()).toBe('de');
  });

  it('uses the default language instead of the browser language for invalid stored values', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem('language', 'fr');
    preference.initialize();
    expect(transloco.getActiveLang()).toBe('en');
    expect(warn).toHaveBeenCalledWith('Unsupported saved language preference:', 'fr');
  });

  it('saves the default language when the browser language is unsupported', () => {
    vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['fr-FR']);
    preference.initialize();
    expect(transloco.getActiveLang()).toBe('en');
    expect(localStorage.getItem('language')).toBe('en');
  });

  it('keeps the language active and reports storage failures', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.spyOn(storage, 'getString').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });
    preference.initialize();
    expect(transloco.getActiveLang()).toBe('en');
    expect(warn).toHaveBeenCalledWith(
      'Unable to read the saved language preference.',
      expect.any(Error),
    );

    vi.spyOn(storage, 'set').mockReturnValue(false);
    preference.selectLanguage('pl');
    expect(transloco.getActiveLang()).toBe('pl');
    expect(warn).toHaveBeenCalledWith('Unable to save the language preference.');
  });
});
