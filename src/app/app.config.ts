import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideStore, provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHighcharts } from 'highcharts-angular';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { appRoutes } from './app.routes';
import { vesselsReducer } from './features/vessels/+state/vessels.reducer';
import { VesselsEffects } from './features/vessels/+state/vessels.effects';
import { emissionsReducer } from './features/emissions/+state/emissions.reducer';
import { EmissionsEffects } from './features/emissions/+state/emissions.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    provideHttpClient(withFetch()),
    provideStore(),
    provideState('vessels', vesselsReducer),
    provideState('emissions', emissionsReducer),
    provideEffects(VesselsEffects, EmissionsEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
    provideHighcharts({
      instance: async () => (await import('highcharts')).default,
    }),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: ':root',
          cssLayer: { name: 'primeng', order: 'primeng' },
        },
      },
    }),
  ],
};
