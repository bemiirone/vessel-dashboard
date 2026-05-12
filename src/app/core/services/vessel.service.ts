import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { Vessel } from '../models';

@Injectable({ providedIn: 'root' })
export class VesselService {
  private readonly api = inject(ApiService);

  getVessels(): Observable<Vessel[]> {
    return this.api.getVessels().pipe(
      catchError(err => throwError(() => new Error(`Failed to load vessels: ${err.message}`)))
    );
  }
}
