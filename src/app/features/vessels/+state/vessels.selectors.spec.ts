import {
  selectAllVessels,
  selectVesselsLoading,
  selectVesselsError,
  selectSelectedVesselId,
  selectSelectedVessel,
} from './vessels.selectors';
import { adapter, VesselsState, initialState } from './vessels.reducer';
import { Vessel } from '../../../core/models';

const vessel = (id: number): Vessel => ({
  id, name: `Vessel ${id}`, mmsi: 100 + id, imo: 200 + id,
  companyId: 1, companyName: 'ACME', startDate: '2020-01-01',
  active: true, vesselType: 'Tanker',
});

function stateWith(vessels: Vessel[], overrides: Partial<VesselsState> = {}): { vessels: VesselsState } {
  const base = adapter.setAll(vessels, initialState);
  return { vessels: { ...base, ...overrides } };
}

describe('vessels selectors', () => {
  describe('selectAllVessels', () => {
    it('returns empty array from initial state', () => {
      expect(selectAllVessels({ vessels: initialState })).toEqual([]);
    });

    it('returns all vessels', () => {
      const result = selectAllVessels(stateWith([vessel(1), vessel(2)]));
      expect(result).toHaveLength(2);
    });
  });

  describe('selectVesselsLoading', () => {
    it('reflects loading flag', () => {
      expect(selectVesselsLoading({ vessels: { ...initialState, loading: true } })).toBe(true);
      expect(selectVesselsLoading({ vessels: { ...initialState, loading: false } })).toBe(false);
    });
  });

  describe('selectVesselsError', () => {
    it('returns null by default', () => {
      expect(selectVesselsError({ vessels: initialState })).toBeNull();
    });

    it('returns the error string when set', () => {
      expect(selectVesselsError({ vessels: { ...initialState, error: 'fail' } })).toBe('fail');
    });
  });

  describe('selectSelectedVesselId', () => {
    it('returns null initially', () => {
      expect(selectSelectedVesselId({ vessels: initialState })).toBeNull();
    });

    it('returns the set id', () => {
      expect(selectSelectedVesselId({ vessels: { ...initialState, selectedVesselId: 7 } })).toBe(7);
    });
  });

  describe('selectSelectedVessel', () => {
    it('returns null when no id selected', () => {
      const result = selectSelectedVessel(stateWith([vessel(1)]));
      expect(result).toBeNull();
    });

    it('returns null when id does not match any vessel', () => {
      const result = selectSelectedVessel(stateWith([vessel(1)], { selectedVesselId: 99 }));
      expect(result).toBeNull();
    });

    it('returns the matching vessel', () => {
      const result = selectSelectedVessel(stateWith([vessel(1), vessel(2)], { selectedVesselId: 2 }));
      expect(result?.id).toBe(2);
      expect(result?.name).toBe('Vessel 2');
    });
  });
});
