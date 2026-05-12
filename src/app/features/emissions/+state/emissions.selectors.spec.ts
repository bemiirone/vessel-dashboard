import {
  selectEmissionVesselIds,
  selectHighchartsSeries,
  selectSelectedVesselEmissions,
} from './emissions.selectors';
import { emissionsReducer, initialState, EmissionsState } from './emissions.reducer';
import { EmissionsActions } from './emissions.actions';
import { VesselEmissions, EmissionDataPoint, EMISSION_TYPE_CONFIGS } from '../../../core/models';
import { adapter } from './emissions.reducer';

const dp = (fromUtc: string, co2: number): EmissionDataPoint => ({
  report_from_utc: fromUtc, report_to_utc: fromUtc,
  co2_emissions: co2, sox_emissions: 1, nox_emissions: 2, pm_emissions: 0.5, ch4_emissions: 0.1,
});

const ve = (id: number): VesselEmissions => ({
  id,
  timeSeries: [dp('2024-01-01T00:00:00Z', 100), dp('2024-02-01T00:00:00Z', 200)],
});

function stateWith(overrides: Partial<EmissionsState>): EmissionsState {
  return { ...initialState, ...overrides };
}

function populatedState(emissions: VesselEmissions[], selectedId?: number): EmissionsState {
  const withData = emissionsReducer(
    initialState,
    EmissionsActions.loadEmissionsSuccess({ emissions }),
  );
  return selectedId !== undefined
    ? { ...withData, selectedVesselId: selectedId }
    : withData;
}

describe('emissions selectors', () => {
  describe('selectEmissionVesselIds', () => {
    it('returns empty Set when no emissions loaded', () => {
      const result = selectEmissionVesselIds.projector([]);
      expect(result.size).toBe(0);
    });

    it('returns Set of all vessel ids', () => {
      const result = selectEmissionVesselIds.projector([ve(1), ve(2), ve(5)]);
      expect(result).toEqual(new Set([1, 2, 5]));
    });
  });

  describe('selectSelectedVesselEmissions', () => {
    it('returns null when no vessel selected', () => {
      const state = populatedState([ve(1)]);
      const entities = adapter.getSelectors().selectEntities(state);
      const result = selectSelectedVesselEmissions.projector(entities, null);
      expect(result).toBeNull();
    });

    it('returns null when selected vessel has no emissions data', () => {
      const state = populatedState([ve(1)]);
      const entities = adapter.getSelectors().selectEntities(state);
      const result = selectSelectedVesselEmissions.projector(entities, 99);
      expect(result).toBeNull();
    });

    it('returns VesselEmissions for the selected vessel', () => {
      const state = populatedState([ve(1), ve(2)]);
      const entities = adapter.getSelectors().selectEntities(state);
      const result = selectSelectedVesselEmissions.projector(entities, 2);
      expect(result?.id).toBe(2);
      expect(result?.timeSeries).toHaveLength(2);
    });
  });

  describe('selectHighchartsSeries', () => {
    it('returns empty array when no vessel selected', () => {
      const series = selectHighchartsSeries.projector(null, ['CO2', 'NOx']);
      expect(series).toEqual([]);
    });

    it('returns one series per selected emission type', () => {
      const vessel = ve(1);
      const series = selectHighchartsSeries.projector(vessel, ['CO2', 'NOx']);
      expect(series).toHaveLength(2);
    });

    it('maps CO2 data points to [timestamp, value] tuples', () => {
      const vessel = ve(1);
      const [co2Series] = selectHighchartsSeries.projector(vessel, ['CO2']);
      const expectedTimestamp = Date.parse('2024-01-01T00:00:00Z');
      expect(co2Series.data[0]).toEqual([expectedTimestamp, 100]);
      expect(co2Series.data[1]).toEqual([Date.parse('2024-02-01T00:00:00Z'), 200]);
    });

    it('uses label and color from EMISSION_TYPE_CONFIGS', () => {
      const vessel = ve(1);
      const [co2Series] = selectHighchartsSeries.projector(vessel, ['CO2']);
      expect(co2Series.name).toBe(EMISSION_TYPE_CONFIGS.CO2.label);
      expect(co2Series.color).toBe(EMISSION_TYPE_CONFIGS.CO2.color);
    });

    it('reflects only the requested emission types', () => {
      const vessel = ve(1);
      const types: any = ['SOx', 'CH4'];
      const series = selectHighchartsSeries.projector(vessel, types);
      const names = series.map((s: any) => s.name);
      expect(names).toContain(EMISSION_TYPE_CONFIGS.SOx.label);
      expect(names).toContain(EMISSION_TYPE_CONFIGS.CH4.label);
      expect(names).not.toContain(EMISSION_TYPE_CONFIGS.CO2.label);
    });

    it('handles a vessel with an empty timeSeries', () => {
      const empty: VesselEmissions = { id: 1, timeSeries: [] };
      const [series] = selectHighchartsSeries.projector(empty, ['CO2']);
      expect(series.data).toEqual([]);
    });
  });
});
