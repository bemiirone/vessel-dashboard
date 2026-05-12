import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { EmissionType, VesselEmissions } from '../../../core/models';
import { EmissionsActions } from './emissions.actions';

export interface EmissionsState extends EntityState<VesselEmissions> {
  selectedVesselId: number | null;
  selectedEmissionTypes: EmissionType[];
  loading: boolean;
  error: string | null;
}

export const adapter: EntityAdapter<VesselEmissions> = createEntityAdapter<VesselEmissions>();

export const initialState: EmissionsState = adapter.getInitialState({
  selectedVesselId: null,
  selectedEmissionTypes: ['CO2', 'NOx'] as EmissionType[],
  loading: false,
  error: null,
});

export const emissionsReducer = createReducer(
  initialState,
  on(EmissionsActions.loadEmissions, state => ({ ...state, loading: true, error: null })),
  on(EmissionsActions.loadEmissionsSuccess, (state, { emissions }) =>
    adapter.setAll(emissions, { ...state, loading: false })
  ),
  on(EmissionsActions.loadEmissionsFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),
  on(EmissionsActions.selectVessel, (state, { vesselId }) => ({
    ...state, selectedVesselId: vesselId,
  })),
  on(EmissionsActions.toggleEmissionType, (state, { emissionType }) => {
    const types = state.selectedEmissionTypes;
    const exists = types.includes(emissionType);
    if (exists && types.length === 1) return state; // always keep at least one
    return {
      ...state,
      selectedEmissionTypes: exists
        ? types.filter(t => t !== emissionType)
        : [...types, emissionType],
    };
  }),
  on(EmissionsActions.setEmissionTypes, (state, { emissionTypes }) => ({
    ...state, selectedEmissionTypes: emissionTypes,
  })),
);
