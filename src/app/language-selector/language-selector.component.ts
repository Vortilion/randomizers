import { Component, signal, inject, afterNextRender } from '@angular/core';
import {
  TranslocoService,
  TranslocoPipe,
  getBrowserLang,
} from '@jsverse/transloco';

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

  changeLanguage(lang: string | unknown): void {
    if (typeof lang === 'string') {
      this.translocoService.setActiveLang(lang);
      this.activeLang.set(this.translocoService.getActiveLang());
    }
  }

  onLanguageChange(event: Event): void {
    const target = event.currentTarget;
    if (target instanceof HTMLSelectElement) {
      this.changeLanguage(target.value);
    }
  }
}
