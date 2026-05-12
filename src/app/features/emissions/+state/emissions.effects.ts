import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType, OnInitEffects } from '@ngrx/effects';
import { Action } from '@ngrx/store';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { EmissionService } from '../../../core/services/emission.service';
import { EmissionsActions } from './emissions.actions';

@Injectable()
export class EmissionsEffects implements OnInitEffects {
  private readonly actions$ = inject(Actions);
  private readonly emissionService = inject(EmissionService);

  ngrxOnInitEffects(): Action {
    return EmissionsActions.loadEmissions();
  }

  loadEmissions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmissionsActions.loadEmissions),
      switchMap(() =>
        this.emissionService.getEmissions().pipe(
          map(emissions => EmissionsActions.loadEmissionsSuccess({ emissions })),
          catchError(err => of(EmissionsActions.loadEmissionsFailure({ error: err.message })))
        )
      )
    )
  );
}
