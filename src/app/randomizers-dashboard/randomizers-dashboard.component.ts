import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LanguageSelectorComponent } from '../language-selector/language-selector.component';
import { PageFooterComponent } from '../page-footer/page-footer.component';

@Component({
  selector: 'app-randomizers-dashboard',
  imports: [
    TranslocoDirective,
    RouterLink,
    LanguageSelectorComponent,
    PageFooterComponent,
  ],
  templateUrl: './randomizers-dashboard.component.html',
  styleUrl: './randomizers-dashboard.component.scss',
})
export class RandomizersDashboardComponent {}
