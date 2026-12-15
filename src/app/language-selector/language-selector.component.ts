import { Component, signal, inject, afterNextRender } from '@angular/core';
import {
  TranslocoService,
  TranslocoPipe,
  getBrowserLang,
} from '@jsverse/transloco';

const LANGUAGE_FLAGS: Readonly<Record<string, string>> = {
  de: '🇩🇪',
  en: '🇬🇧',
  pl: '🇵🇱',
};

@Component({
  selector: 'app-language-selector',
  imports: [TranslocoPipe],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {
  private translocoService = inject(TranslocoService);

  activeLang = signal<string>('');
  availableLangs = signal<string[]>([]);

  constructor() {
    const browserLang = getBrowserLang();
    const availableLangs = this.translocoService.getAvailableLangs();
    this.availableLangs.set(
      availableLangs.map((lang) => (typeof lang === 'string' ? lang : lang.id)),
    );

    if (browserLang && this.translocoService.isLang(browserLang)) {
      this.activeLang.set(browserLang);
      if (this.translocoService.getActiveLang() !== browserLang) {
        afterNextRender(() => {
          this.translocoService.setActiveLang(browserLang);
        });
      }
    } else {
      const defaultLang = this.translocoService.getDefaultLang();
      this.activeLang.set(defaultLang);
    }
  }

  changeLanguage(lang: string): void {
    this.translocoService.setActiveLang(lang);
    this.activeLang.set(this.translocoService.getActiveLang());
  }

  flagForLanguage(lang: string): string {
    return LANGUAGE_FLAGS[lang] ?? '🌐';
  }

  selectLanguage(
    lang: string,
    menu: HTMLDetailsElement,
    trigger: HTMLElement,
  ): void {
    this.changeLanguage(lang);
    menu.open = false;
    trigger.focus();
  }
}
