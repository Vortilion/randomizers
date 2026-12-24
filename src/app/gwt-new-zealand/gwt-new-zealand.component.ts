import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { NgOptimizedImage } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import type { MatSelectChange } from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import { map } from 'rxjs/operators';
import type { PlayerCountOption } from '../models/player-count-option.model';
import type { Tile } from '../models/tile.model';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { LocalStorageService } from '../shared/local-storage.service';
import { randomStartingPlayer } from '../shared/random-starting-player';
import { GwtNewZealandConfigService } from './gwt-new-zealand-config.service';

const PLAYER_COUNT_STORAGE_KEY = 'gwt-nz-playerCount';

@Component({
  selector: 'app-gwt-new-zealand',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatGridListModule,
    MatSelectModule,
    NgOptimizedImage,
    PageFooterComponent,
    PageHeaderComponent,
    TranslocoDirective,
  ],
  templateUrl: './gwt-new-zealand.component.html',
  styleUrl: './gwt-new-zealand.component.scss',
})
export class GwtNewZealandComponent {
  private readonly config = inject(GwtNewZealandConfigService);
  private readonly responsive = inject(BreakpointObserver);
  private readonly storage = inject(LocalStorageService);

  readonly playerCount = this.config.playerCount;
  readonly playerCountList: PlayerCountOption[] = [
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4', value: 4 },
  ];

  readonly randomNeutralBuildings = signal<Tile[]>([]);
  readonly randomHarborMasters = signal<Tile[]>([]);
  readonly randomPlayerBuildings = signal<Tile[]>([]);
  readonly randomDeckbuildingModules = signal<string[]>([]);
  readonly startingPlayer = signal(1);

  readonly isXSmall = toSignal(
    this.responsive.observe(Breakpoints.XSmall).pipe(
      map((result) => result.matches),
    ),
    { initialValue: false },
  );

  readonly isMax1280 = toSignal(
    this.responsive.observe('(max-width: 1280px)').pipe(
      map((result) => result.matches),
    ),
    { initialValue: false },
  );

  constructor() {
    const storedPlayerCount = this.storage.getNumber(PLAYER_COUNT_STORAGE_KEY);
    if (
      storedPlayerCount !== null &&
      this.playerCountList.some(({ value }) => value === storedPlayerCount)
    ) {
      this.config.setPlayerCount(storedPlayerCount);
    } else {
      this.storage.setNumber(PLAYER_COUNT_STORAGE_KEY, this.playerCount());
    }

    this.randomizeSetup();
  }

  onPlayerCountChange(event: MatSelectChange): void {
    const playerCount = Number(event.value);
    this.storage.setNumber(PLAYER_COUNT_STORAGE_KEY, playerCount);
    this.config.setPlayerCount(playerCount);
    this.startingPlayer.set(randomStartingPlayer(playerCount));
  }

  randomizeSetup(): void {
    this.startingPlayer.set(randomStartingPlayer(this.playerCount()));
    this.randomNeutralBuildings.set(
      this.config.getRandomNeutralBuildingOrder(),
    );
    this.randomHarborMasters.set(this.config.getRandomHarborMasters());
    this.randomPlayerBuildings.set(this.config.getRandomPlayerBuildings());
    this.randomDeckbuildingModules.set(
      this.config.getRandomDeckbuildingModules(),
    );
  }
}
