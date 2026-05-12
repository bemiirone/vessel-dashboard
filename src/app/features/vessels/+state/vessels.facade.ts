import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { VesselsActions } from './vessels.actions';
import {
  selectAllVessels,
  selectVesselsLoading,
  selectVesselsError,
  selectSelectedVesselId,
  selectSelectedVessel,
} from './vessels.selectors';

@Injectable({ providedIn: 'root' })
export class VesselsFacade {
  private readonly store = inject(Store);

  vessels$ = this.store.select(selectAllVessels);
  loading$ = this.store.select(selectVesselsLoading);
  error$ = this.store.select(selectVesselsError);
  selectedVesselId$ = this.store.select(selectSelectedVesselId);
  selectedVessel$ = this.store.select(selectSelectedVessel);

  loadVessels(): void {
    this.store.dispatch(VesselsActions.loadVessels());
  }

  selectVessel(vesselId: number): void {
    this.store.dispatch(VesselsActions.selectVessel({ vesselId }));
  }

  clearSelectedVessel(): void {
    this.store.dispatch(VesselsActions.clearSelectedVessel());
  }
}
