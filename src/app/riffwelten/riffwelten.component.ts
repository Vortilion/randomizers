import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectChange } from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import type { PlayerCountOption } from '../models/player-count-option.model';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { LocalStorageService } from '../shared/local-storage.service';
import { randomStartingPlayer } from '../shared/random-starting-player';
import {
  RiffweltenConfigService,
  SEALIFE_CLASSES,
  SEALIFE_CLASS_LIMITS,
  type SealifeType,
} from './riffwelten-config.service';

const FISH_PER_COLOR_BY_PLAYER_COUNT: Readonly<Record<number, number>> = {
  1: 9,
  2: 14,
  3: 19,
  4: 24,
};

@Component({
  selector: 'app-riffwelten',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule,
    PageHeaderComponent,
    PageFooterComponent,
    TranslocoDirective,
  ],
  templateUrl: './riffwelten.component.html',
  styleUrl: './riffwelten.component.scss',
})
export class RiffweltenComponent {
  private readonly configService = inject(RiffweltenConfigService);
  private readonly storageService = inject(LocalStorageService);

  readonly playerCountOptions: PlayerCountOption[] = [
    { label: '1', value: 1 },
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4', value: 4 },
  ];
  readonly playerCount = signal(2);
  readonly startingPlayer = signal<number | null>(null);
  readonly selectedTypes = signal<SealifeType[]>([]);
  readonly sealifeTilesPerType = computed(() =>
    this.playerCount() <= 2 ? 2 : this.playerCount(),
  );
  readonly sealifeTileTotal = computed(() => this.sealifeTilesPerType() * 10);
  readonly fishPerColor = computed(
    () => FISH_PER_COLOR_BY_PLAYER_COUNT[this.playerCount()],
  );
  readonly fishTotal = computed(() => this.fishPerColor() * 4);
  readonly classCounts = computed(() =>
    SEALIFE_CLASSES.map((tileClass) => ({
      name: tileClass,
      count: this.selectedTypes().filter((type) => type.class === tileClass)
        .length,
      limit: SEALIFE_CLASS_LIMITS[tileClass],
    })),
  );

  constructor() {
    const savedPlayerCount = this.storageService.getNumber(
      'riffwelten-playerCount',
    );
    if (
      savedPlayerCount !== null &&
      Number.isInteger(savedPlayerCount) &&
      savedPlayerCount >= 1 &&
      savedPlayerCount <= 4
    ) {
      this.playerCount.set(savedPlayerCount);
    }

    this.randomizeSetup();
  }

  onPlayerCountChange(event: MatSelectChange): void {
    const playerCount = Number(event.value);
    if (!Number.isInteger(playerCount) || playerCount < 1 || playerCount > 4) {
      return;
    }

    this.playerCount.set(playerCount);
    this.storageService.setNumber('riffwelten-playerCount', playerCount);
    this.drawStartingPlayer();
  }

  randomizeSetup(): void {
    this.drawStartingPlayer();
    this.selectedTypes.set(this.configService.randomizeSealifeTypes());
  }

  private drawStartingPlayer(): void {
    const playerCount = this.playerCount();
    this.startingPlayer.set(playerCount === 1 ? null : randomStartingPlayer(playerCount));
  }
}
