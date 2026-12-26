import { inject, Injectable } from '@angular/core';
import { getBrowserLang, TranslocoService } from '@jsverse/transloco';
import { LocalStorageService } from '../shared/local-storage.service';

const LANGUAGE_STORAGE_KEY = 'language';

@Injectable({ providedIn: 'root' })
export class LanguagePreferenceService {
  private readonly transloco = inject(TranslocoService);
  private readonly storage = inject(LocalStorageService);

  initialize(): void {
    let savedLanguage: string | null;
    try {
      savedLanguage = this.storage.getString(LANGUAGE_STORAGE_KEY);
    } catch (error) {
      console.warn('Unable to read the saved language preference.', error);
      this.transloco.setActiveLang(this.transloco.getDefaultLang());
      return;
    }

    if (savedLanguage !== null) {
      if (this.transloco.isLang(savedLanguage)) {
        this.transloco.setActiveLang(savedLanguage);
      } else {
        console.warn('Unsupported saved language preference:', savedLanguage);
        this.transloco.setActiveLang(this.transloco.getDefaultLang());
      }
      return;
    }

    const browserLanguage = getBrowserLang();
    const initialLanguage =
      browserLanguage && this.transloco.isLang(browserLanguage)
        ? browserLanguage
        : this.transloco.getDefaultLang();
    this.transloco.setActiveLang(initialLanguage);
    this.saveLanguage(initialLanguage);
  }

  selectLanguage(language: string): void {
    if (!this.transloco.isLang(language)) {
      throw new RangeError(`Unsupported language: ${language}`);
    }

    this.transloco.setActiveLang(language);
    this.saveLanguage(language);
  }

  private saveLanguage(language: string): void {
    try {
      if (!this.storage.set(LANGUAGE_STORAGE_KEY, language)) {
        console.warn('Unable to save the language preference.');
      }
    } catch (error) {
      console.warn('Unable to save the language preference.', error);
    }
  }
}
