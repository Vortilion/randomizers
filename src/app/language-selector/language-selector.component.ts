import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService, TranslocoPipe } from '@jsverse/transloco';
import { LanguagePreferenceService } from './language-preference.service';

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
  private readonly translocoService = inject(TranslocoService);
  private readonly languagePreference = inject(LanguagePreferenceService);

  readonly activeLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });
  readonly availableLangs = this.translocoService
    .getAvailableLangs()
    .map((lang) => (typeof lang === 'string' ? lang : lang.id));

  changeLanguage(lang: string): void {
    this.languagePreference.selectLanguage(lang);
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
