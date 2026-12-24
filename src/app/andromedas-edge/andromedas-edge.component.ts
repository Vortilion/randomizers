import { Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import {
  FACTION_TRANSLATION_KEYS,
  isSoloDifficulty,
  randomizeAndromedasEdgeSetup,
  SOLO_COMMANDER_TRANSLATION_KEYS,
  SOLO_DIFFICULTIES,
  type SoloDifficulty,
} from './andromedas-edge-setup';

@Component({
  selector: 'app-andromedas-edge',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    TranslocoDirective,
    PageHeaderComponent,
    PageFooterComponent,
  ],
  templateUrl: './andromedas-edge.component.html',
  styleUrl: './andromedas-edge.component.scss',
})
export class AndromedasEdgeComponent {
  readonly playerCounts = [1, 2, 3, 4];
  readonly factionTranslationKeys = FACTION_TRANSLATION_KEYS;
  readonly soloDifficulties = SOLO_DIFFICULTIES;
  readonly playerCount = signal(2);
  readonly soloDifficulty = signal<SoloDifficulty>(1);
  readonly setup = signal(randomizeAndromedasEdgeSetup(this.playerCount(), this.soloDifficulty()));
  readonly soloCommanderTranslationKey = computed(() => {
    const commander = this.setup().soloCommander;
    return commander === null ? null : SOLO_COMMANDER_TRANSLATION_KEYS[commander];
  });

  setPlayerCount(count: number): void {
    if (!this.playerCounts.includes(count)) {
      throw new RangeError('Invalid player count.');
    }
    this.playerCount.set(count);
    this.randomizeSetup();
  }

  setSoloDifficulty(difficulty: number): void {
    if (!isSoloDifficulty(difficulty)) {
      throw new RangeError('Invalid solo difficulty.');
    }
    this.soloDifficulty.set(difficulty);
    this.randomizeSetup();
  }

  randomizeSetup(): void {
    this.setup.set(randomizeAndromedasEdgeSetup(this.playerCount(), this.soloDifficulty()));
  }
}
