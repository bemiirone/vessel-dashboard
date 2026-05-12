import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { VesselService } from '../../../core/services/vessel.service';
import { VesselsActions } from './vessels.actions';

@Injectable()
export class VesselsEffects {
  private readonly actions$ = inject(Actions);
  private readonly vesselService = inject(VesselService);

  loadVessels$ = createEffect(() =>
    this.actions$.pipe(
      ofType(VesselsActions.loadVessels),
      switchMap(() =>
        this.vesselService.getVessels().pipe(
          map(vessels => VesselsActions.loadVesselsSuccess({ vessels })),
          catchError(err => of(VesselsActions.loadVesselsFailure({ error: err.message })))
        )
      )
    )
  );
}
