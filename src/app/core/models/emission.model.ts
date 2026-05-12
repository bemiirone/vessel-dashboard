export type EmissionType = 'CO2' | 'SOx' | 'NOx' | 'PM' | 'CH4';

export interface EmissionDataPoint {
  report_from_utc: string;
  report_to_utc: string;
  co2_emissions: number;
  sox_emissions: number;
  nox_emissions: number;
  pm_emissions: number;
  ch4_emissions: number;
}

export interface VesselEmissions {
  id: number;
  timeSeries: EmissionDataPoint[];
}

export interface EmissionTypeConfig {
  label: string;
  color: string;
  key: keyof Pick<EmissionDataPoint, 'co2_emissions' | 'sox_emissions' | 'nox_emissions' | 'pm_emissions' | 'ch4_emissions'>;
}

export const EMISSION_TYPE_CONFIGS: Record<EmissionType, EmissionTypeConfig> = {
  CO2: { label: 'CO₂', color: '#4f8ef7', key: 'co2_emissions' },
  SOx: { label: 'SOₓ', color: '#f7a44f', key: 'sox_emissions' },
  NOx: { label: 'NOₓ', color: '#e05c5c', key: 'nox_emissions' },
  PM:  { label: 'PM',  color: '#4caf82', key: 'pm_emissions'  },
  CH4: { label: 'CH₄', color: '#b44ff7', key: 'ch4_emissions' },
};
