import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { EmissionService } from './emission.service';
import { ApiService } from './api.service';
import { VesselEmissions } from '../models';

const mockEmissions: VesselEmissions = { id: 1, timeSeries: [] };

describe('EmissionService', () => {
  let service: EmissionService;
  let apiSpy: { getEmissions: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    apiSpy = { getEmissions: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        EmissionService,
        { provide: ApiService, useValue: apiSpy },
      ],
    });
    service = TestBed.inject(EmissionService);
  });

  it('returns emissions from the API', () => {
    apiSpy.getEmissions.mockReturnValue(of([mockEmissions]));
    let result: VesselEmissions[] | undefined;
    service.getEmissions().subscribe(e => (result = e));
    expect(result).toEqual([mockEmissions]);
  });

  it('wraps API errors with a descriptive message', () => {
    apiSpy.getEmissions.mockReturnValue(throwError(() => new Error('403')));
    let error: Error | undefined;
    service.getEmissions().subscribe({ error: e => (error = e) });
    expect(error?.message).toContain('Failed to load emissions');
  });
});
