import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { provideMockActions } from '@ngrx/effects/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { of, throwError, Subject } from 'rxjs';
import { VesselsEffects } from './vessels.effects';
import { VesselsActions } from './vessels.actions';
import { VesselService } from '../../../core/services/vessel.service';
import { selectAllVessels } from './vessels.selectors';
import { Vessel } from '../../../core/models';

const vessel = (id: number): Vessel => ({
  id, name: `Vessel ${id}`, mmsi: 100 + id, imo: 200 + id,
  companyId: 1, companyName: 'ACME', startDate: '2020-01-01',
  active: true, vesselType: 'Tanker',
});

describe('VesselsEffects', () => {
  let actions$: Subject<any>;
  let effects: VesselsEffects;
  let store: MockStore;
  let vesselServiceSpy: { getVessels: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    actions$ = new Subject();
    vesselServiceSpy = { getVessels: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        VesselsEffects,
        provideMockActions(() => actions$),
        provideMockStore({ selectors: [{ selector: selectAllVessels, value: [] }] }),
        { provide: VesselService, useValue: vesselServiceSpy },
      ],
    });

    effects = TestBed.inject(VesselsEffects);
    store = TestBed.inject(MockStore);
  });

  describe('loadVessels$', () => {
    it('dispatches loadVesselsSuccess when store is empty', () => {
      store.overrideSelector(selectAllVessels, []);
      store.refreshState();
      vesselServiceSpy.getVessels.mockReturnValue(of([vessel(1)]));

      let result: any;
      effects.loadVessels$.subscribe(a => (result = a));
      actions$.next(VesselsActions.loadVessels());

      expect(result).toEqual(VesselsActions.loadVesselsSuccess({ vessels: [vessel(1)] }));
    });

    it('dispatches nothing when vessels already in store', () => {
      store.overrideSelector(selectAllVessels, [vessel(1)]);
      store.refreshState();

      const emitted: any[] = [];
      effects.loadVessels$.subscribe(a => emitted.push(a));
      actions$.next(VesselsActions.loadVessels());

      expect(emitted).toHaveLength(0);
      expect(vesselServiceSpy.getVessels).not.toHaveBeenCalled();
    });

    it('dispatches loadVesselsFailure on service error', () => {
      store.overrideSelector(selectAllVessels, []);
      store.refreshState();
      vesselServiceSpy.getVessels.mockReturnValue(
        throwError(() => new Error('Network error'))
      );

      let result: any;
      effects.loadVessels$.subscribe(a => (result = a));
      actions$.next(VesselsActions.loadVessels());

      expect(result.type).toBe(VesselsActions.loadVesselsFailure.type);
      expect(result.error).toContain('Network error');
    });
  });
});
