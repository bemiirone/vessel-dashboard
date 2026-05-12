import { createFeatureSelector, createSelector } from '@ngrx/store';
import { adapter, VesselsState } from './vessels.reducer';

const selectVesselsState = createFeatureSelector<VesselsState>('vessels');

const { selectAll, selectEntities } = adapter.getSelectors();

export const selectAllVessels = createSelector(selectVesselsState, selectAll);
export const selectVesselEntities = createSelector(selectVesselsState, selectEntities);
export const selectVesselsLoading = createSelector(selectVesselsState, s => s.loading);
export const selectVesselsError = createSelector(selectVesselsState, s => s.error);
export const selectSelectedVesselId = createSelector(selectVesselsState, s => s.selectedVesselId);
export const selectSelectedVessel = createSelector(
  selectVesselEntities,
  selectSelectedVesselId,
  (entities, id) => (id != null ? entities[id] ?? null : null)
);
