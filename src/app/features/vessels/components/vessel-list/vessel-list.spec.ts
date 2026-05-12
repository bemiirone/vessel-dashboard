import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { VesselListComponent } from './vessel-list';
import { VesselsFacade } from '../../+state/vessels.facade';

describe('VesselListComponent', () => {
  let component: VesselListComponent;
  let mockFacade: {
    loadVessels: ReturnType<typeof vi.fn>;
    vessels$: any;
    loading$: any;
    error$: any;
    selectedVesselId$: any;
    selectedVessel$: any;
  };

  beforeEach(() => {
    mockFacade = {
      loadVessels: vi.fn(),
      vessels$: of([]),
      loading$: of(false),
      error$: of(null),
      selectedVesselId$: of(null),
      selectedVessel$: of(null),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: VesselsFacade, useValue: mockFacade }],
    });

    component = TestBed.runInInjectionContext(() => new VesselListComponent());
  });

  describe('ngOnInit', () => {
    it('dispatches loadVessels', () => {
      component.ngOnInit();
      expect(mockFacade.loadVessels).toHaveBeenCalledOnce();
    });
  });

  describe('startDate valueFormatter', () => {
    const formatter = () => {
      const col = component.columnDefs.find(c => c.field === 'startDate')!;
      return col.valueFormatter as (p: { value: any }) => string;
    };

    it('formats a valid ISO date as DD/MM/YYYY', () => {
      const result = formatter()({ value: '2023-06-15' });
      expect(result).toBe('15/06/2023');
    });

    it('returns empty string for a null value', () => {
      expect(formatter()({ value: null })).toBe('');
    });

    it('returns empty string for an undefined value', () => {
      expect(formatter()({ value: undefined })).toBe('');
    });
  });

  describe('active cellRenderer', () => {
    const renderer = () => {
      const col = component.columnDefs.find(c => c.field === 'active')!;
      return col.cellRenderer as (p: { value: boolean }) => string;
    };

    it('renders "Active" text for true', () => {
      expect(renderer()({ value: true })).toContain('Active');
    });

    it('renders "Inactive" text for false', () => {
      expect(renderer()({ value: false })).toContain('Inactive');
    });

    it('uses success CSS variables for active state', () => {
      const html = renderer()({ value: true });
      expect(html).toContain('var(--color-success)');
      expect(html).toContain('var(--color-success-bg)');
      expect(html).not.toContain('var(--color-error)');
    });

    it('uses error CSS variables for inactive state', () => {
      const html = renderer()({ value: false });
      expect(html).toContain('var(--color-error)');
      expect(html).toContain('var(--color-error-bg)');
      expect(html).not.toContain('var(--color-success)');
    });

    it('renders a span element', () => {
      expect(renderer()({ value: true })).toMatch(/^<span /);
    });
  });

  describe('getRowId', () => {
    it('returns vessel id as string', () => {
      const result = component.gridOptions.getRowId!({ data: { id: 42 } } as any);
      expect(result).toBe('42');
    });
  });
});
