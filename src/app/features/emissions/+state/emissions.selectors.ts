import { createFeatureSelector, createSelector } from '@ngrx/store';
import { adapter, EmissionsState } from './emissions.reducer';
import { EMISSION_TYPE_CONFIGS } from '../../../core/models';

const selectEmissionsState = createFeatureSelector<EmissionsState>('emissions');
const { selectAll, selectEntities } = adapter.getSelectors();

export const selectAllEmissions = createSelector(selectEmissionsState, selectAll);
export const selectEmissionsEntities = createSelector(selectEmissionsState, selectEntities);
export const selectEmissionsLoading = createSelector(selectEmissionsState, s => s.loading);
export const selectEmissionsError = createSelector(selectEmissionsState, s => s.error);
export const selectEmissionsSelectedVesselId = createSelector(selectEmissionsState, s => s.selectedVesselId);
export const selectSelectedEmissionTypes = createSelector(selectEmissionsState, s => s.selectedEmissionTypes);

export const selectSelectedVesselEmissions = createSelector(
  selectEmissionsEntities,
  selectEmissionsSelectedVesselId,
  (entities, id) => (id != null ? entities[id] ?? null : null)
);

export const selectEmissionVesselIds = createSelector(
  selectAllEmissions,
  emissions => new Set(emissions.map(e => e.id))
);

export const selectHighchartsSeries = createSelector(
  selectSelectedVesselEmissions,
  selectSelectedEmissionTypes,
  (vesselEmissions, types) => {
    if (!vesselEmissions) return [];
    return types.map(type => {
      const config = EMISSION_TYPE_CONFIGS[type];
      return {
        name: config.label,
        color: config.color,
        data: vesselEmissions.timeSeries.map(dp => [
          Date.parse(dp.report_from_utc),
          dp[config.key],
        ] as [number, number]),
      };
    });
  }
);
