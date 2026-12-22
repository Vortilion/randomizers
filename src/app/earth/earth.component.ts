import { Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { EarthMode, randomizeEarthSetup } from './earth-setup';

@Component({
  selector: 'app-earth',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    TranslocoDirective,
    PageHeaderComponent,
    PageFooterComponent,
  ],
  templateUrl: './earth.component.html',
  styleUrl: './earth.component.scss',
})
export class EarthComponent {
  readonly playerCounts = [1, 2, 3, 4, 5];
  readonly modes: readonly EarthMode[] = ['beginner', 'standard', 'advanced'];
  readonly playerCount = signal(2);
  readonly mode = signal<EarthMode>('standard');
  readonly effectiveMode = computed(() => this.playerCount() === 1 ? 'standard' : this.mode());
  readonly setup = signal(randomizeEarthSetup(this.playerCount(), this.effectiveMode()));

  setPlayerCount(count: number): void {
    if (!this.playerCounts.includes(count)) {
      throw new RangeError('Invalid player count.');
    }
    this.playerCount.set(count);
    this.randomizeSetup();
  }

  setMode(mode: EarthMode): void {
    if (!this.modes.includes(mode)) {
      throw new RangeError('Invalid game mode.');
    }
    this.mode.set(mode);
    this.randomizeSetup();
  }

  randomizeSetup(): void {
    this.setup.set(randomizeEarthSetup(this.playerCount(), this.effectiveMode()));
  }
}
