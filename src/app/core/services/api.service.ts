import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Vessel, VesselEmissions } from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  getVessels(): Observable<Vessel[]> {
    return this.http.get<Vessel[]>(`${this.base}/vessels.json`);
  }

  getEmissions(): Observable<VesselEmissions[]> {
    return this.http.get<VesselEmissions[]>(`${this.base}/emissions.json`);
  }
}
