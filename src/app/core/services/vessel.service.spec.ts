import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { VesselService } from './vessel.service';
import { ApiService } from './api.service';
import { Vessel } from '../models';

const mockVessel: Vessel = {
  id: 1, name: 'Test Ship', mmsi: 123456789, imo: 9876543,
  companyId: 1, companyName: 'ACME', startDate: '2020-01-01',
  active: true, vesselType: 'Tanker',
};

describe('VesselService', () => {
  let service: VesselService;
  let apiSpy: { getVessels: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    apiSpy = { getVessels: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        VesselService,
        { provide: ApiService, useValue: apiSpy },
      ],
    });
    service = TestBed.inject(VesselService);
  });

  it('returns vessels from the API', () => {
    apiSpy.getVessels.mockReturnValue(of([mockVessel]));
    let result: Vessel[] | undefined;
    service.getVessels().subscribe(v => (result = v));
    expect(result).toEqual([mockVessel]);
  });

  it('wraps API errors with a descriptive message', () => {
    apiSpy.getVessels.mockReturnValue(throwError(() => new Error('500')));
    let error: Error | undefined;
    service.getVessels().subscribe({ error: e => (error = e) });
    expect(error?.message).toContain('Failed to load vessels');
  });
});
