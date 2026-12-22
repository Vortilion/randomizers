import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { TranslocoDirective } from '@jsverse/transloco';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { randomizeKartographSetup } from './kartograph-setup';

@Component({
  selector: 'app-kartograph',
  imports: [MatButtonModule, TranslocoDirective, PageHeaderComponent, PageFooterComponent],
  templateUrl: './kartograph.component.html',
  styleUrl: './kartograph.component.scss',
})
export class KartographComponent {
  readonly decrees = ['A', 'B', 'C', 'D'] as const;
  readonly setup = signal(randomizeKartographSetup());

  randomizeSetup(): void {
    this.setup.set(randomizeKartographSetup());
  }
}
