import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, filter, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { of } from 'rxjs';
import { Store } from '@ngrx/store';
import { VesselService } from '../../../core/services/vessel.service';
import { VesselsActions } from './vessels.actions';
import { selectAllVessels } from './vessels.selectors';

@Injectable()
export class VesselsEffects {
  private readonly actions$ = inject(Actions);
  private readonly vesselService = inject(VesselService);
  private readonly store = inject(Store);

  loadVessels$ = createEffect(() =>
    this.actions$.pipe(
      ofType(VesselsActions.loadVessels),
      withLatestFrom(this.store.select(selectAllVessels)),
      filter(([, vessels]) => vessels.length === 0),
      switchMap(() =>
        this.vesselService.getVessels().pipe(
          map(vessels => VesselsActions.loadVesselsSuccess({ vessels })),
          catchError(err => of(VesselsActions.loadVesselsFailure({ error: err.message })))
        )
      )
    )
  );
}
