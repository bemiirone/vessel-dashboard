import { TestBed } from '@angular/core/testing';
import { ElementRef } from '@angular/core';
import { vi } from 'vitest';
import { BehaviorSubject, of } from 'rxjs';
import { EmissionChartComponent } from './emission-chart';
import { VesselsFacade } from '../../../vessels/+state/vessels.facade';
import { EmissionsFacade } from '../../+state/emissions.facade';
import { Vessel } from '../../../../core/models';

const vessel = (id: number, name = `Vessel ${id}`): Vessel => ({
  id, name, mmsi: 100 + id, imo: 200 + id,
  companyId: 1, companyName: 'ACME', startDate: '2020-01-01',
  active: true, vesselType: 'Tanker',
});

describe('EmissionChartComponent', () => {
  let component: EmissionChartComponent;
  let hostEl: HTMLElement;

  let vessels$: BehaviorSubject<Vessel[]>;
  let emissionVesselIds$: BehaviorSubject<Set<number>>;
  let selectedVesselId$: BehaviorSubject<number | null>;

  let mockVesselsFacade: {
    vessels$: BehaviorSubject<Vessel[]>;
    loading$: any;
    error$: any;
    selectedVesselId$: any;
    selectedVessel$: any;
    loadVessels: ReturnType<typeof vi.fn>;
    selectVessel: ReturnType<typeof vi.fn>;
  };
  let mockEmissionsFacade: {
    emissionVesselIds$: BehaviorSubject<Set<number>>;
    selectedVesselId$: BehaviorSubject<number | null>;
    selectedEmissionTypes$: any;
    highchartsSeries$: any;
    loading$: any;
    error$: any;
    selectVessel: ReturnType<typeof vi.fn>;
    toggleEmissionType: ReturnType<typeof vi.fn>;
    setEmissionTypes: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    hostEl = document.createElement('div');
    vessels$ = new BehaviorSubject<Vessel[]>([]);
    emissionVesselIds$ = new BehaviorSubject<Set<number>>(new Set());
    selectedVesselId$ = new BehaviorSubject<number | null>(null);

    mockVesselsFacade = {
      vessels$,
      loading$: of(false),
      error$: of(null),
      selectedVesselId$: of(null),
      selectedVessel$: of(null),
      loadVessels: vi.fn(),
      selectVessel: vi.fn(),
    };

    mockEmissionsFacade = {
      emissionVesselIds$,
      selectedVesselId$,
      selectedEmissionTypes$: of(['CO2', 'NOx']),
      highchartsSeries$: of([]),
      loading$: of(false),
      error$: of(null),
      selectVessel: vi.fn(),
      toggleEmissionType: vi.fn(),
      setEmissionTypes: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: VesselsFacade, useValue: mockVesselsFacade },
        { provide: EmissionsFacade, useValue: mockEmissionsFacade },
        { provide: ElementRef, useValue: { nativeElement: hostEl } },
      ],
    });

    component = TestBed.runInInjectionContext(() => new EmissionChartComponent());
  });

  describe('ngOnInit', () => {
    it('calls vesselsFacade.loadVessels', () => {
      component.ngOnInit();
      expect(mockVesselsFacade.loadVessels).toHaveBeenCalledOnce();
    });
  });

  describe('vesselDropdownOpen signal', () => {
    it('starts closed', () => {
      expect(component.vesselDropdownOpen()).toBe(false);
    });

    it('toggleVesselDropdown opens when closed', () => {
      component.toggleVesselDropdown();
      expect(component.vesselDropdownOpen()).toBe(true);
    });

    it('toggleVesselDropdown closes when open', () => {
      component.toggleVesselDropdown();
      component.toggleVesselDropdown();
      expect(component.vesselDropdownOpen()).toBe(false);
    });

    it('onEscape closes the dropdown', () => {
      component.toggleVesselDropdown();
      component.onEscape();
      expect(component.vesselDropdownOpen()).toBe(false);
    });
  });

  describe('onDocumentClick', () => {
    it('closes dropdown when click is outside the host element', () => {
      component.toggleVesselDropdown();
      const outside = document.createElement('button');
      component.onDocumentClick({ target: outside } as any);
      expect(component.vesselDropdownOpen()).toBe(false);
    });

    it('keeps dropdown open when click is inside the host element', () => {
      component.toggleVesselDropdown();
      const inside = document.createElement('button');
      hostEl.appendChild(inside);
      component.onDocumentClick({ target: inside } as any);
      expect(component.vesselDropdownOpen()).toBe(true);
    });
  });

  describe('onVesselChange', () => {
    it('dispatches to both facades and closes dropdown', () => {
      component.toggleVesselDropdown();
      component.onVesselChange(7);
      expect(mockEmissionsFacade.selectVessel).toHaveBeenCalledWith(7);
      expect(mockVesselsFacade.selectVessel).toHaveBeenCalledWith(7);
      expect(component.vesselDropdownOpen()).toBe(false);
    });

    it('skips facade dispatch for falsy id but still closes dropdown', () => {
      component.toggleVesselDropdown();
      component.onVesselChange(0);
      expect(mockEmissionsFacade.selectVessel).not.toHaveBeenCalled();
      expect(mockVesselsFacade.selectVessel).not.toHaveBeenCalled();
      expect(component.vesselDropdownOpen()).toBe(false);
    });
  });

  describe('vesselOptions$', () => {
    it('emits only vessels that have emissions data', () => {
      vessels$.next([vessel(1), vessel(2), vessel(3)]);
      emissionVesselIds$.next(new Set([1, 3]));

      let result: any;
      component.vesselOptions$.subscribe(v => (result = v));

      expect(result).toEqual([
        { label: 'Vessel 1', value: 1 },
        { label: 'Vessel 3', value: 3 },
      ]);
    });

    it('emits empty array when no emissions data loaded yet', () => {
      vessels$.next([vessel(1), vessel(2)]);
      emissionVesselIds$.next(new Set());

      let result: any;
      component.vesselOptions$.subscribe(v => (result = v));

      expect(result).toEqual([]);
    });

    it('updates when emissions vessel ids change', () => {
      vessels$.next([vessel(1), vessel(2)]);
      emissionVesselIds$.next(new Set([1]));

      const results: any[] = [];
      component.vesselOptions$.subscribe(v => results.push(v));

      emissionVesselIds$.next(new Set([1, 2]));

      expect(results.at(-1)).toEqual([
        { label: 'Vessel 1', value: 1 },
        { label: 'Vessel 2', value: 2 },
      ]);
    });
  });

  describe('selectedVesselLabel$', () => {
    it('returns placeholder when no vessel selected', () => {
      vessels$.next([vessel(1, 'Arctic Star')]);
      emissionVesselIds$.next(new Set([1]));
      selectedVesselId$.next(null);

      let label: string | undefined;
      component.selectedVesselLabel$.subscribe(l => (label = l));

      expect(label).toBe('Select a vessel…');
    });

    it('returns the vessel name when a vessel is selected', () => {
      vessels$.next([vessel(1, 'Arctic Star'), vessel(2, 'Pacific Dawn')]);
      emissionVesselIds$.next(new Set([1, 2]));
      selectedVesselId$.next(2);

      let label: string | undefined;
      component.selectedVesselLabel$.subscribe(l => (label = l));

      expect(label).toBe('Pacific Dawn');
    });
  });
});
