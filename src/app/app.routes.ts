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
  {
    path: 'emissions',
    loadComponent: () =>
      import('./features/emissions/components/emission-chart/emission-chart').then(
        m => m.EmissionChartComponent
      ),
    title: 'Emissions',
  },
  { path: '**', redirectTo: 'vessels' },
];
