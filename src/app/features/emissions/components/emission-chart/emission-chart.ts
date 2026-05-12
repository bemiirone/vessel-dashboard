import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { map } from 'rxjs/operators';
import { VesselsFacade } from '../../../vessels/+state/vessels.facade';
import { EmissionsFacade } from '../../+state/emissions.facade';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { ErrorDisplayComponent } from '../../../../shared/components/error-display/error-display';
import { EMISSION_TYPE_CONFIGS, EmissionType } from '../../../../core/models';

@Component({
  selector: 'app-emission-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, FormsModule, LoadingSpinnerComponent, ErrorDisplayComponent],
  templateUrl: './emission-chart.html',
  styleUrl: './emission-chart.css',
})
export class EmissionChartComponent implements OnInit {
  readonly vesselsFacade = inject(VesselsFacade);
  readonly emissionsFacade = inject(EmissionsFacade);

  readonly emissionTypes = Object.keys(EMISSION_TYPE_CONFIGS) as EmissionType[];
  readonly emissionTypeConfigs = EMISSION_TYPE_CONFIGS;

  readonly vesselOptions$ = this.vesselsFacade.vessels$.pipe(
    map(vessels => vessels.map(v => ({ label: v.name, value: v.id })))
  );

  ngOnInit(): void {
    this.vesselsFacade.loadVessels();
  }

  onVesselChange(vesselId: string): void {
    if (vesselId) {
      this.emissionsFacade.selectVessel(Number(vesselId));
    }
  }

  isTypeSelected(types: EmissionType[] | null, type: EmissionType): boolean {
    return types?.includes(type) ?? false;
  }
}
