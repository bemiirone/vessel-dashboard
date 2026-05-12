import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Vessel } from '../../../core/models';

export const VesselsActions = createActionGroup({
  source: 'Vessels',
  events: {
    'Load Vessels': emptyProps(),
    'Load Vessels Success': props<{ vessels: Vessel[] }>(),
    'Load Vessels Failure': props<{ error: string }>(),
    'Select Vessel': props<{ vesselId: number }>(),
    'Clear Selected Vessel': emptyProps(),
  },
});
