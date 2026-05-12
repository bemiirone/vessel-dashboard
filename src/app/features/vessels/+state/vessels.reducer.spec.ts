import { vesselsReducer, initialState, VesselsState } from './vessels.reducer';
import { VesselsActions } from './vessels.actions';
import { Vessel } from '../../../core/models';

const vessel = (id: number): Vessel => ({
  id, name: `Vessel ${id}`, mmsi: 100 + id, imo: 200 + id,
  companyId: 1, companyName: 'ACME', startDate: '2020-01-01',
  active: true, vesselType: 'Tanker',
});

describe('vesselsReducer', () => {
  it('returns initial state for unknown action', () => {
    const state = vesselsReducer(undefined, { type: '@@INIT' } as any);
    expect(state).toEqual(initialState);
  });

  describe('loadVessels', () => {
    it('sets loading true when store is empty', () => {
      const state = vesselsReducer(initialState, VesselsActions.loadVessels());
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('does NOT set loading true when vessels already exist', () => {
      const populated = vesselsReducer(initialState, VesselsActions.loadVesselsSuccess({ vessels: [vessel(1)] }));
      const state = vesselsReducer(populated, VesselsActions.loadVessels());
      expect(state.loading).toBe(false);
    });

    it('clears any previous error regardless', () => {
      const errored = { ...initialState, error: 'previous error' };
      const state = vesselsReducer(errored, VesselsActions.loadVessels());
      expect(state.error).toBeNull();
    });
  });

  describe('loadVesselsSuccess', () => {
    it('populates entities and clears loading', () => {
      const loading = { ...initialState, loading: true };
      const state = vesselsReducer(loading, VesselsActions.loadVesselsSuccess({ vessels: [vessel(1), vessel(2)] }));
      expect(state.loading).toBe(false);
      expect(state.ids).toHaveLength(2);
      expect(state.entities[1]?.name).toBe('Vessel 1');
    });

    it('replaces existing entities on re-load', () => {
      const first = vesselsReducer(initialState, VesselsActions.loadVesselsSuccess({ vessels: [vessel(1)] }));
      const second = vesselsReducer(first, VesselsActions.loadVesselsSuccess({ vessels: [vessel(2), vessel(3)] }));
      expect(second.ids).toHaveLength(2);
      expect(second.entities[1]).toBeUndefined();
    });
  });

  describe('loadVesselsFailure', () => {
    it('sets error and clears loading', () => {
      const loading = { ...initialState, loading: true };
      const state = vesselsReducer(loading, VesselsActions.loadVesselsFailure({ error: 'Network error' }));
      expect(state.loading).toBe(false);
      expect(state.error).toBe('Network error');
    });
  });

  describe('selectVessel', () => {
    it('sets selectedVesselId', () => {
      const state = vesselsReducer(initialState, VesselsActions.selectVessel({ vesselId: 42 }));
      expect(state.selectedVesselId).toBe(42);
    });
  });

  describe('clearSelectedVessel', () => {
    it('resets selectedVesselId to null', () => {
      const selected = { ...initialState, selectedVesselId: 42 };
      const state = vesselsReducer(selected as VesselsState, VesselsActions.clearSelectedVessel());
      expect(state.selectedVesselId).toBeNull();
    });
  });
});
