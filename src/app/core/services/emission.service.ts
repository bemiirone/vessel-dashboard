import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { VesselEmissions } from '../models';

@Injectable({ providedIn: 'root' })
export class EmissionService {
  private readonly api = inject(ApiService);

  getEmissions(): Observable<VesselEmissions[]> {
    return this.api.getEmissions().pipe(
      catchError(err => throwError(() => new Error(`Failed to load emissions: ${err.message}`)))
    );
  }
}
