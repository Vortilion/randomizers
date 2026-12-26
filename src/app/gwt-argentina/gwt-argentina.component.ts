import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectChange } from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { MatGridListModule } from '@angular/material/grid-list';
import { TranslocoDirective } from '@jsverse/transloco';
import { map } from 'rxjs/operators';
import type { PlayerCountOption } from '../models/player-count-option.model';
import type { Tile } from '../models/tile.model';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { randomStartingPlayer } from '../shared/random-starting-player';
import {
  getRandomCities,
  getRandomNeutralBuildingOrder,
  getRandomPlayerBuildings,
  getRandomStationMasters,
} from './gwt-argentina-setup';

@Component({
  selector: 'app-gwt-argentina',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatGridListModule,
    PageHeaderComponent,
    PageFooterComponent,
    TranslocoDirective,
  ],
  templateUrl: './gwt-argentina.component.html',
  styleUrls: ['./gwt-argentina.component.scss'],
})
export class GwtArgentinaComponent {
  private responsive = inject(BreakpointObserver);

  randomNeutralBuildings = signal<Tile[]>([]);
  randomPlayerBuildings = signal<Tile[]>([]);
  randomStationMasters = signal<Tile[]>([]);
  randomCities = signal<Tile[]>([]);
  startingPlayer = signal(1);
  playerCountList = signal<PlayerCountOption[]>([
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4', value: 4 },
  ]);

  isXSmall = toSignal(
    this.responsive.observe(Breakpoints.XSmall).pipe(
      map((result) => result.matches)
    ),
    { initialValue: false }
  );

  isMax1280 = toSignal(
    this.responsive.observe('(max-width: 1280px)').pipe(
      map((result) => result.matches)
    ),
    { initialValue: false }
  );

  playerCount = signal(2);

  constructor() {
    this.randomizeSetup();
  }

  onPlayerCountChange(event: MatSelectChange): void {
    const playerCount = Number(event.value);
    this.playerCount.set(playerCount);
    this.startingPlayer.set(randomStartingPlayer(playerCount));
  }

  randomizeSetup(): void {
    this.startingPlayer.set(randomStartingPlayer(this.playerCount()));
    this.randomNeutralBuildings.set(
      getRandomNeutralBuildingOrder(),
    );

    this.randomStationMasters.set(
      getRandomStationMasters(),
    );

    this.randomPlayerBuildings.set(
      getRandomPlayerBuildings(),
    );

    this.randomCities.set(getRandomCities());
  }
}
