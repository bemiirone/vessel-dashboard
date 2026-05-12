import { emissionsReducer, initialState } from './emissions.reducer';
import { EmissionsActions } from './emissions.actions';
import { VesselEmissions, EmissionDataPoint } from '../../../core/models';

const dp = (date: string): EmissionDataPoint => ({
  report_from_utc: date, report_to_utc: date,
  co2_emissions: 10, sox_emissions: 2, nox_emissions: 3, pm_emissions: 1, ch4_emissions: 0.5,
});

const vesselEmissions = (id: number): VesselEmissions => ({
  id, timeSeries: [dp('2024-01-01'), dp('2024-02-01')],
});

describe('emissionsReducer', () => {
  it('returns initial state for unknown action', () => {
    const state = emissionsReducer(undefined, { type: '@@INIT' } as any);
    expect(state).toEqual(initialState);
  });

  it('initial selectedEmissionTypes defaults to CO2 and NOx', () => {
    expect(initialState.selectedEmissionTypes).toEqual(['CO2', 'NOx']);
  });

  describe('loadEmissions', () => {
    it('sets loading true and clears error', () => {
      const state = emissionsReducer({ ...initialState, error: 'old' }, EmissionsActions.loadEmissions());
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('loadEmissionsSuccess', () => {
    it('populates entities and clears loading', () => {
      const loading = { ...initialState, loading: true };
      const state = emissionsReducer(loading, EmissionsActions.loadEmissionsSuccess({
        emissions: [vesselEmissions(1), vesselEmissions(2)],
      }));
      expect(state.loading).toBe(false);
      expect(state.ids).toHaveLength(2);
      expect(state.entities[1]?.timeSeries).toHaveLength(2);
    });
  });

  describe('loadEmissionsFailure', () => {
    it('sets error and clears loading', () => {
      const loading = { ...initialState, loading: true };
      const state = emissionsReducer(loading, EmissionsActions.loadEmissionsFailure({ error: 'Timeout' }));
      expect(state.loading).toBe(false);
      expect(state.error).toBe('Timeout');
    });
  });

  describe('selectVessel', () => {
    it('updates selectedVesselId', () => {
      const state = emissionsReducer(initialState, EmissionsActions.selectVessel({ vesselId: 7 }));
      expect(state.selectedVesselId).toBe(7);
    });
  });

  describe('toggleEmissionType', () => {
    it('adds a type that is not currently selected', () => {
      const base = { ...initialState, selectedEmissionTypes: ['CO2'] as any };
      const state = emissionsReducer(base, EmissionsActions.toggleEmissionType({ emissionType: 'SOx' }));
      expect(state.selectedEmissionTypes).toContain('SOx');
      expect(state.selectedEmissionTypes).toContain('CO2');
    });

    it('removes a type that is currently selected', () => {
      const base = { ...initialState, selectedEmissionTypes: ['CO2', 'NOx'] as any };
      const state = emissionsReducer(base, EmissionsActions.toggleEmissionType({ emissionType: 'NOx' }));
      expect(state.selectedEmissionTypes).not.toContain('NOx');
      expect(state.selectedEmissionTypes).toContain('CO2');
    });

    it('does not remove the last remaining type', () => {
      const base = { ...initialState, selectedEmissionTypes: ['CO2'] as any };
      const state = emissionsReducer(base, EmissionsActions.toggleEmissionType({ emissionType: 'CO2' }));
      expect(state.selectedEmissionTypes).toEqual(['CO2']);
    });
  });

  describe('setEmissionTypes', () => {
    it('replaces selectedEmissionTypes', () => {
      const state = emissionsReducer(initialState, EmissionsActions.setEmissionTypes({
        emissionTypes: ['SOx', 'PM', 'CH4'],
      }));
      expect(state.selectedEmissionTypes).toEqual(['SOx', 'PM', 'CH4']);
    });
  });
});
