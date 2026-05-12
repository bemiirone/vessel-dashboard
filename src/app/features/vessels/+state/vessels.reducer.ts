import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { Vessel } from '../../../core/models';
import { VesselsActions } from './vessels.actions';

export interface VesselsState extends EntityState<Vessel> {
  selectedVesselId: number | null;
  loading: boolean;
  error: string | null;
}

export const adapter: EntityAdapter<Vessel> = createEntityAdapter<Vessel>();

export const initialState: VesselsState = adapter.getInitialState({
  selectedVesselId: null,
  loading: false,
  error: null,
});

export const vesselsReducer = createReducer(
  initialState,
  on(VesselsActions.loadVessels, state => ({
    ...state,
    loading: state.ids.length === 0,
    error: null,
  })),
  on(VesselsActions.loadVesselsSuccess, (state, { vessels }) =>
    adapter.setAll(vessels, { ...state, loading: false })
  ),
  on(VesselsActions.loadVesselsFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),
  on(VesselsActions.selectVessel, (state, { vesselId }) => ({
    ...state, selectedVesselId: vesselId,
  })),
  on(VesselsActions.clearSelectedVessel, state => ({
    ...state, selectedVesselId: null,
  })),
);
