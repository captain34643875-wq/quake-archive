import type { Earthquake, EarthquakeApiResponse } from '../types/earthquake';
import { convertIntensityValue, formatTsunami, getEarthquakeCountry, normalizeJmaTime, parseCod, parseNumericValue } from '../utils/earthquakeUtils';

const mockEarthquakes: Earthquake[] = [
  {
    id: 'JMA_001',
    source: 'JMA',
    time: '2026-08-02T05:10:00.000Z',
    location: 'Off the coast of Miyagi, Japan',
    magnitude: 5.8,
    intensity: '진도 6약',
    depth: 40,
    latitude: 38.1,
    longitude: 142.2,
    tsunami: '없음',
    country: 'Japan'
  },
  {
    id: 'USGS_001',
    source: 'USGS',
    time: '2026-08-01T21:40:00.000Z',
    location: 'Southern Alaska, United States',
    magnitude: 6.2,
    intensity: '진도 5강',
    depth: 30,
    latitude: 60.1,
    longitude: -149.9,
    tsunami: '있음',
    country: 'United States'
  },
  {
    id: 'JMA_002',
    source: 'JMA',
    time: '2026-07-30T18:20:00.000Z',
    location: 'Near Tokyo, Japan',
    magnitude: 4.1,
    intensity: '진도 4',
    depth: 10,
    latitude: 35.7,
    longitude: 139.8,
    tsunami: '없음',
    country: 'Japan'
  },
  {
    id: 'USGS_002',
    source: 'USGS',
    time: '2026-07-28T13:05:00.000Z',
    location: 'Northern Chile',
    magnitude: 5.4,
    intensity: '진도 5약',
    depth: 80,
    latitude: -24.1,
    longitude: -68.9,
    tsunami: '없음',
    country: 'Chile'
  }
];

function withFormatting(data: Earthquake[]): Earthquake[] {
  return data.map((quake) => ({
    ...quake,
    formattedTime: new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(quake.time))
  }));
}

export async function getEarthquakes(): Promise<EarthquakeApiResponse> {
  return {
    earthquakes: withFormatting(mockEarthquakes.slice().sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())),
    total: mockEarthquakes.length,
    page: 1,
    pageSize: 10
  };
}

export async function getEarthquakeById(id: string): Promise<Earthquake | null> {
  const quake = mockEarthquakes.find((item) => item.id === id);
  if (!quake) {
    return null;
  }
  return withFormatting([quake])[0];
}

export async function createEarthquake(payload: Partial<Earthquake>): Promise<Earthquake> {
  const created: Earthquake = {
    id: `API_${Date.now()}`,
    source: 'JMA',
    time: new Date().toISOString(),
    location: payload.location || 'New Event',
    magnitude: payload.magnitude || 0,
    intensity: payload.intensity || '정보 없음',
    depth: payload.depth || 0,
    latitude: payload.latitude || 0,
    longitude: payload.longitude || 0,
    tsunami: payload.tsunami || '없음',
    country: payload.country || getEarthquakeCountry(payload.location || 'New Event')
  };

  return created;
}

export function normalizeJmaPayload(data: unknown): Earthquake[] {
  const list = Array.isArray(data) ? data : (data as { list?: unknown[] })?.list || [];
  return list.map((item: any, index: number) => {
    const quake = item.earthquake || item;
    const timeValue = item.at || item.time || item.originTime || quake?.time || item.announceTime;
    const time = timeValue ? new Date(normalizeJmaTime(timeValue)).toISOString() : new Date().toISOString();
    const magnitudeValue = parseFloat(quake?.mag || quake?.magnitude || item.mag || item.magnitude || item.m || '0');
    const depthValue = parseNumericValue(quake?.depth || item.depth || item.hypocenter?.depth);
    const intensityValue = quake?.maxi || quake?.maxScale || item.maxi || item.maxScale || item.intensity || item.maxIntensity || '정보 없음';
    const codInfo = parseCod(item.cod || quake?.cod);
    const location = item?.en_anm || quake?.en_anm || item?.anm || quake?.anm || item?.location || quake?.location || item?.hypocenter?.name || quake?.hypocenter?.name || '위치 정보 없음';
    const tsunamiValue = item.domesticTsunami || quake?.domesticTsunami || quake?.tsunami || item.tsunami || '';

    return {
      id: item.eid || item.id || quake?.eid || quake?.id || `JMA_${index}`,
      source: 'JMA' as const,
      time,
      location: typeof location === 'string' && location.trim() ? location.trim() : '위치 정보 없음',
      magnitude: Number.isFinite(magnitudeValue) ? magnitudeValue : 0,
      intensity: convertIntensityValue(intensityValue),
      depth: Number.isFinite(depthValue) ? depthValue : codInfo?.depth,
      latitude: codInfo?.latitude ?? parseNumericValue(item.latitude || quake?.latitude),
      longitude: codInfo?.longitude ?? parseNumericValue(item.longitude || quake?.longitude),
      url: item.url || undefined,
      tsunami: formatTsunami(tsunamiValue),
      country: getEarthquakeCountry(typeof location === 'string' ? location : 'Unknown')
    };
  });
}
