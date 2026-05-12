import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';

describe('ApiService', () => {
  let service: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ApiService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  describe('getVessels', () => {
    it('GETs the correct vessels URL', () => {
      service.getVessels().subscribe();
      const req = http.expectOne(`${environment.apiUrl}/vessels.json`);
      expect(req.request.method).toBe('GET');
      req.flush([]);
    });

    it('returns the response array', () => {
      const mockVessels = [{ id: 1, name: 'Ship A' }];
      let result: any;
      service.getVessels().subscribe(v => (result = v));
      http.expectOne(`${environment.apiUrl}/vessels.json`).flush(mockVessels);
      expect(result).toEqual(mockVessels);
    });
  });

  describe('getEmissions', () => {
    it('GETs the correct emissions URL', () => {
      service.getEmissions().subscribe();
      const req = http.expectOne(`${environment.apiUrl}/emissions.json`);
      expect(req.request.method).toBe('GET');
      req.flush([]);
    });

    it('returns the response array', () => {
      const mockEmissions = [{ id: 1, timeSeries: [] }];
      let result: any;
      service.getEmissions().subscribe(e => (result = e));
      http.expectOne(`${environment.apiUrl}/emissions.json`).flush(mockEmissions);
      expect(result).toEqual(mockEmissions);
    });
  });
});
