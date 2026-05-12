import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { provideMockActions } from '@ngrx/effects/testing';
import { of, throwError, Subject } from 'rxjs';
import { EmissionsEffects } from './emissions.effects';
import { EmissionsActions } from './emissions.actions';
import { EmissionService } from '../../../core/services/emission.service';
import { VesselEmissions } from '../../../core/models';

const mockEmissions: VesselEmissions[] = [{ id: 1, timeSeries: [] }, { id: 2, timeSeries: [] }];

describe('EmissionsEffects', () => {
  let actions$: Subject<any>;
  let effects: EmissionsEffects;
  let emissionServiceSpy: { getEmissions: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    actions$ = new Subject();
    emissionServiceSpy = { getEmissions: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        EmissionsEffects,
        provideMockActions(() => actions$),
        { provide: EmissionService, useValue: emissionServiceSpy },
      ],
    });

    effects = TestBed.inject(EmissionsEffects);
  });

  describe('ngrxOnInitEffects', () => {
    it('returns loadEmissions action', () => {
      const action = effects.ngrxOnInitEffects();
      expect(action.type).toBe(EmissionsActions.loadEmissions.type);
    });
  });

  describe('loadEmissions$', () => {
    it('dispatches loadEmissionsSuccess on service success', () => {
      emissionServiceSpy.getEmissions.mockReturnValue(of(mockEmissions));

      let result: any;
      effects.loadEmissions$.subscribe(a => (result = a));
      actions$.next(EmissionsActions.loadEmissions());

      expect(result).toEqual(EmissionsActions.loadEmissionsSuccess({ emissions: mockEmissions }));
    });

    it('dispatches loadEmissionsFailure on service error', () => {
      emissionServiceSpy.getEmissions.mockReturnValue(
        throwError(() => new Error('Timeout'))
      );

      let result: any;
      effects.loadEmissions$.subscribe(a => (result = a));
      actions$.next(EmissionsActions.loadEmissions());

      expect(result.type).toBe(EmissionsActions.loadEmissionsFailure.type);
      expect(result.error).toContain('Timeout');
    });

    it('cancels in-flight request when loadEmissions dispatched again (switchMap)', () => {
      const firstCall = new Subject<VesselEmissions[]>();
      const secondCall = of(mockEmissions);
      let callCount = 0;
      emissionServiceSpy.getEmissions.mockImplementation(() => {
        callCount++;
        return callCount === 1 ? firstCall : secondCall;
      });

      const results: any[] = [];
      effects.loadEmissions$.subscribe(a => results.push(a));

      actions$.next(EmissionsActions.loadEmissions());
      actions$.next(EmissionsActions.loadEmissions()); // cancels first
      firstCall.next([]);                               // late emission — should be ignored

      expect(results).toHaveLength(1);
      expect(results[0]).toEqual(EmissionsActions.loadEmissionsSuccess({ emissions: mockEmissions }));
    });
  });
});
