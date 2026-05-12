import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { EmissionType } from '../../../core/models';
import { EmissionsActions } from './emissions.actions';
import {
  selectEmissionsLoading,
  selectEmissionsError,
  selectEmissionsSelectedVesselId,
  selectSelectedEmissionTypes,
  selectEmissionVesselIds,
  selectHighchartsSeries,
} from './emissions.selectors';

@Injectable({ providedIn: 'root' })
export class EmissionsFacade {
  private readonly store = inject(Store);

  emissionVesselIds$ = this.store.select(selectEmissionVesselIds);
  loading$ = this.store.select(selectEmissionsLoading);
  error$ = this.store.select(selectEmissionsError);
  selectedVesselId$ = this.store.select(selectEmissionsSelectedVesselId);
  selectedEmissionTypes$ = this.store.select(selectSelectedEmissionTypes);
  highchartsSeries$ = this.store.select(selectHighchartsSeries);

  selectVessel(vesselId: number): void {
    this.store.dispatch(EmissionsActions.selectVessel({ vesselId }));
  }

  toggleEmissionType(emissionType: EmissionType): void {
    this.store.dispatch(EmissionsActions.toggleEmissionType({ emissionType }));
  }

  setEmissionTypes(emissionTypes: EmissionType[]): void {
    this.store.dispatch(EmissionsActions.setEmissionTypes({ emissionTypes }));
  }
}
