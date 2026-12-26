import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDialog } from '@angular/material/dialog';
import type { MatSelectChange } from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import type { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { TranslocoDirective } from '@jsverse/transloco';
import { map } from 'rxjs/operators';
import type { PlayerCountOption } from '../models/player-count-option.model';
import type { Tile } from '../models/tile.model';
import { PageFooterComponent } from '../page-footer/page-footer.component';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { randomStartingPlayer } from '../shared/random-starting-player';
import {
  getRandomNeutralBuildingOrder,
  getRandomPlayerBuildings,
  getRandomStationMasters,
} from './gwt-second-edition-setup';
import { VariantWarningDialogComponent } from './variant-warning-dialog.component';

@Component({
  selector: 'app-gwt-second-edition',
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatFormFieldModule,
    MatGridListModule,
    MatSelectModule,
    MatSlideToggleModule,
    PageHeaderComponent,
    PageFooterComponent,
    TranslocoDirective,
  ],
  templateUrl: './gwt-second-edition.component.html',
  styleUrl: './gwt-second-edition.component.scss',
})
export class GwtSecondEditionComponent {
  readonly dialog = inject(MatDialog);
  private responsive = inject(BreakpointObserver);

  randomNeutralBuildings = signal<Tile[]>([]);
  randomPlayerBuildings = signal<Tile[]>([]);
  randomStationMasters = signal<Tile[]>([]);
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
  useSimmental = signal<boolean>(false);
  useBrahman = signal<boolean>(false);
  useRailsToTheNorth = signal(false);

  constructor() {
    this.randomizeSetup();
  }

  openDialog() {
    return this.dialog.open(VariantWarningDialogComponent);
  }

  onPlayerCountChange(event: MatSelectChange): void {
    const playerCount = Number(event.value);
    this.playerCount.set(playerCount);
    this.startingPlayer.set(randomStartingPlayer(playerCount));
  }

  resetVariants(): void {
    const dialogRef = this.openDialog();

    dialogRef.afterClosed().subscribe(() => {
      this.useSimmental.set(false);
      this.useBrahman.set(false);
    });
  }

  onVariantChange(name: string, event: MatSlideToggleChange): void {
    if (
      (this.useBrahman() && name === 'useSimmental' && event.checked) ||
      (this.useSimmental() && name === 'useBrahman' && event.checked)
    ) {
      this.resetVariants();
    } else {
      if (name === 'useSimmental') {
        this.useSimmental.set(event.checked);
      } else if (name === 'useBrahman') {
        this.useBrahman.set(event.checked);
      }
    }
  }

  onExpansionChange(event: MatSlideToggleChange): void {
    this.useRailsToTheNorth.set(event.checked);
    this.randomStationMasters.set(getRandomStationMasters(event.checked));
  }

  randomizeSetup(): void {
    this.startingPlayer.set(randomStartingPlayer(this.playerCount()));
    this.randomNeutralBuildings.set(
      getRandomNeutralBuildingOrder(),
    );

    this.randomStationMasters.set(
      getRandomStationMasters(this.useRailsToTheNorth()),
    );

    this.randomPlayerBuildings.set(
      getRandomPlayerBuildings(),
    );
  }
}
