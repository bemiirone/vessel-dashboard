import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  { path: '', redirectTo: 'vessels', pathMatch: 'full' },
  {
    path: 'vessels',
    loadComponent: () =>
      import('./features/vessels/components/vessel-list/vessel-list').then(
        m => m.VesselListComponent
      ),
    title: 'Vessels',
  },
  { path: '**', redirectTo: 'vessels' },
];
