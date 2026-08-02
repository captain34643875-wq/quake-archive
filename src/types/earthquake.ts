export type EarthquakeSource = 'KMA' | 'JMA' | 'USGS';

export interface Earthquake {
  id: string;
  source: EarthquakeSource;
  time: string;
  location: string;
  magnitude: number;
  intensity?: string;
  depth?: number;
  latitude?: number;
  longitude?: number;
  url?: string;
  tsunami?: string;
  country?: string;
  region?: string;
  formattedTime?: string;
}

export interface EarthquakeApiResponse {
  earthquakes: Earthquake[];
  total: number;
  page: number;
  pageSize: number;
}

export interface EarthquakeFilters {
  search: string;
  country: string;
  minMagnitude: string;
  minIntensity: string;
  minDepth: string;
  sort: 'latest' | 'magnitude' | 'depth';
  view: 'table' | 'card';
  dateFrom?: string;
  dateTo?: string;
}
