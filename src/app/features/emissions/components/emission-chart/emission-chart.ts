import { Component, ChangeDetectionStrategy, OnInit, inject, signal, ElementRef, HostListener } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { combineLatest } from 'rxjs';
import { debounceTime, map, shareReplay } from 'rxjs/operators';
import type * as Highcharts from 'highcharts';
import { HighchartsChartComponent } from 'highcharts-angular';
import { VesselsFacade } from '../../../vessels/+state/vessels.facade';
import { EmissionsFacade } from '../../+state/emissions.facade';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { ErrorDisplayComponent } from '../../../../shared/components/error-display/error-display';
import { EMISSION_TYPE_CONFIGS, EmissionType } from '../../../../core/models';
import { BASE_CHART_OPTIONS } from '../../../../shared/utils/highcharts-theme';

@Component({
  selector: 'app-emission-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, HighchartsChartComponent, LoadingSpinnerComponent, ErrorDisplayComponent],
  templateUrl: './emission-chart.html',
  styleUrl: './emission-chart.css',
})
export class EmissionChartComponent implements OnInit {
  private readonly elementRef = inject(ElementRef);
  readonly vesselsFacade = inject(VesselsFacade);
  readonly emissionsFacade = inject(EmissionsFacade);

  readonly emissionTypes = Object.keys(EMISSION_TYPE_CONFIGS) as EmissionType[];
  readonly emissionTypeConfigs = EMISSION_TYPE_CONFIGS;

  vesselDropdownOpen = signal(false);

  readonly vesselOptions$ = combineLatest([
    this.vesselsFacade.vessels$,
    this.emissionsFacade.emissionVesselIds$,
  ]).pipe(
    map(([vessels, ids]) =>
      vessels
        .filter(v => ids.has(v.id))
        .map(v => ({ label: v.name, value: v.id }))
    ),
    shareReplay(1),
  );

  readonly selectedVesselLabel$ = combineLatest([
    this.vesselOptions$,
    this.emissionsFacade.selectedVesselId$,
  ]).pipe(
    map(([options, id]) => options.find(o => o.value === id)?.label ?? 'Select a vessel…')
  );

  readonly chartOptions$ = this.emissionsFacade.highchartsSeries$.pipe(
    debounceTime(50),
    map(series => ({
      ...BASE_CHART_OPTIONS,
      series: series as Highcharts.SeriesOptionsType[],
    }))
  );

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.vesselDropdownOpen.set(false);
    }
  }

  @HostListener('keydown.escape')
  onEscape(): void {
    this.vesselDropdownOpen.set(false);
  }

  ngOnInit(): void {
    this.vesselsFacade.loadVessels();
  }

  toggleVesselDropdown(): void {
    this.vesselDropdownOpen.update(v => !v);
  }

  onVesselChange(vesselId: number): void {
    if (vesselId) {
      this.emissionsFacade.selectVessel(vesselId);
      this.vesselsFacade.selectVessel(vesselId);
    }
    this.vesselDropdownOpen.set(false);
  }
}
