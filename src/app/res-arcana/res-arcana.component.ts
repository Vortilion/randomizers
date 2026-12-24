import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectChange } from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoDirective } from '@jsverse/transloco';
import type { PlayerCountOption } from '../models/player-count-option.model';
import type { PlaceOfPowerSide } from '../models/place-of-power-side.model';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { LocalStorageService } from '../shared/local-storage.service';
import { randomStartingPlayer } from '../shared/random-starting-player';
import { ResArcanaConfigService } from './res-arcana-config.service';

const MONUMENTS_BY_EXPANDED_PLAYER_COUNT: Readonly<Record<number, number>> = {
  2: 7,
  3: 10,
  4: 12,
  5: 14,
};

const PLACES_BY_EXPANDED_PLAYER_COUNT: Readonly<Record<number, number>> = {
  2: 4,
  3: 5,
  4: 6,
  5: 7,
};

@Component({
  selector: 'app-res-arcana',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSlideToggleModule,
    PageHeaderComponent,
    PageFooterComponent,
    TranslocoDirective,
  ],
  templateUrl: './res-arcana.component.html',
  styleUrl: './res-arcana.component.scss',
})
export class ResArcanaComponent {
  private readonly configService = inject(ResArcanaConfigService);
  private readonly storageService = inject(LocalStorageService);

  readonly useLuxEtTenebrae = signal(false);
  readonly usePerlaeImperii = signal(false);
  readonly playerCount = signal(2);
  readonly startingPlayer = signal(1);
  readonly selectedPlaces = signal<PlaceOfPowerSide[]>([]);

  readonly hasExpansion = computed(
    () => this.useLuxEtTenebrae() || this.usePerlaeImperii(),
  );
  readonly playerCountOptions = computed<PlayerCountOption[]>(() => {
    const maxPlayers = this.hasExpansion() ? 5 : 4;
    return Array.from({ length: maxPlayers - 1 }, (_, index) => {
      const value = index + 2;
      return { label: String(value), value };
    });
  });
  readonly monumentCount = computed(() =>
    this.hasExpansion()
      ? MONUMENTS_BY_EXPANDED_PLAYER_COUNT[this.playerCount()]
      : 10,
  );
  readonly placesCount = computed(() =>
    this.hasExpansion()
      ? PLACES_BY_EXPANDED_PLAYER_COUNT[this.playerCount()]
      : 5,
  );

  constructor() {
    const savedLuxEtTenebrae = this.storageService.get<unknown>(
      'rar-useLuxEtTenebrae',
    );
    const savedPerlaeImperii = this.storageService.get<unknown>(
      'rar-usePerlaeImperii',
    );
    const savedPlayerCount = this.storageService.getNumber('rar-playerCount');

    if (typeof savedLuxEtTenebrae === 'boolean') {
      this.useLuxEtTenebrae.set(savedLuxEtTenebrae);
    }
    if (typeof savedPerlaeImperii === 'boolean') {
      this.usePerlaeImperii.set(savedPerlaeImperii);
    }
    if (
      savedPlayerCount !== null &&
      Number.isInteger(savedPlayerCount) &&
      savedPlayerCount >= 2 &&
      savedPlayerCount <= (this.hasExpansion() ? 5 : 4)
    ) {
      this.playerCount.set(savedPlayerCount);
    }

    this.randomizeSetup();
  }

  onExpansionChange(expansion: 'lux' | 'perlae', checked: boolean): void {
    if (expansion === 'lux') {
      this.useLuxEtTenebrae.set(checked);
      this.storageService.set('rar-useLuxEtTenebrae', checked);
    } else {
      this.usePerlaeImperii.set(checked);
      this.storageService.set('rar-usePerlaeImperii', checked);
    }

    if (!this.hasExpansion() && this.playerCount() === 5) {
      this.setPlayerCount(4);
    }
  }

  onPlayerCountChange(event: MatSelectChange): void {
    const playerCount = Number(event.value);
    if (
      !Number.isInteger(playerCount) ||
      !this.playerCountOptions().some((option) => option.value === playerCount)
    ) {
      return;
    }

    this.setPlayerCount(playerCount);
  }

  randomizeSetup(): void {
    this.startingPlayer.set(randomStartingPlayer(this.playerCount()));
    this.selectedPlaces.set(
      this.configService.randomizePlaces(
        this.useLuxEtTenebrae(),
        this.usePerlaeImperii(),
        this.placesCount(),
      ),
    );
  }

  private setPlayerCount(playerCount: number): void {
    this.playerCount.set(playerCount);
    this.startingPlayer.set(randomStartingPlayer(playerCount));
    this.storageService.setNumber('rar-playerCount', playerCount);
  }
}
