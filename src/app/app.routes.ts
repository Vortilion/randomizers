import { Routes } from '@angular/router';
import { RandomizersDashboardComponent } from './randomizers-dashboard/randomizers-dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: RandomizersDashboardComponent,
  },
  {
    path: 'gwt-argentina',
    loadComponent: () =>
      import('./gwt-argentina/gwt-argentina.component').then(
        (component) => component.GwtArgentinaComponent,
      ),
  },
  {
    path: 'gwt-2nd-edition',
    loadComponent: () =>
      import('./gwt-second-edition/gwt-second-edition.component').then(
        (component) => component.GwtSecondEditionComponent,
      ),
  },
  {
    path: 'gwt-new-zealand',
    loadComponent: () =>
      import('./gwt-new-zealand/gwt-new-zealand.component').then(
        (component) => component.GwtNewZealandComponent,
      ),
  },
  {
    path: 'shallow-sea',
    loadComponent: () =>
      import('./riffwelten/riffwelten.component').then(
        (component) => component.RiffweltenComponent,
      ),
  },
  {
    path: 'res-arcana',
    loadComponent: () =>
      import('./res-arcana/res-arcana.component').then(
        (component) => component.ResArcanaComponent,
      ),
  },
  {
    path: 'earth',
    loadComponent: () =>
      import('./earth/earth.component').then((component) => component.EarthComponent),
  },
  {
    path: 'andromedas-edge',
    loadComponent: () =>
      import('./andromedas-edge/andromedas-edge.component').then(
        (component) => component.AndromedasEdgeComponent,
      ),
  },
  {
    path: 'kartograph',
    loadComponent: () =>
      import('./cartographers/kartograph.component').then(
        (component) => component.KartographComponent,
      ),
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
