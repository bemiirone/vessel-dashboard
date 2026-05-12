import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { EmissionType, VesselEmissions } from '../../../core/models';

export const EmissionsActions = createActionGroup({
  source: 'Emissions',
  events: {
    'Load Emissions': emptyProps(),
    'Load Emissions Success': props<{ emissions: VesselEmissions[] }>(),
    'Load Emissions Failure': props<{ error: string }>(),
    'Select Vessel': props<{ vesselId: number }>(),
    'Toggle Emission Type': props<{ emissionType: EmissionType }>(),
    'Set Emission Types': props<{ emissionTypes: EmissionType[] }>(),
  },
});
