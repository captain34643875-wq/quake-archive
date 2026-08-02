import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Earthquake, EarthquakeFilters } from '../types/earthquake';
import { getEarthquakes } from '../services/mockApi';

const initialFilters: EarthquakeFilters = {
  search: '',
  country: 'all',
  minMagnitude: '',
  minIntensity: '',
  minDepth: '',
  sort: 'latest',
  view: 'table'
};

function EarthquakeListPage() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [filters, setFilters] = useState<EarthquakeFilters>(initialFilters);

  useEffect(() => {
    getEarthquakes().then((response) => setEarthquakes(response.earthquakes));
  }, []);

  const filtered = useMemo(() => {
    const result = earthquakes.filter((quake) => {
      const matchesSearch = `${quake.location} ${quake.country}`.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCountry = filters.country === 'all' || quake.country === filters.country;
      const matchesMagnitude = !filters.minMagnitude || quake.magnitude >= Number(filters.minMagnitude);
      const matchesIntensity = !filters.minIntensity || (quake.intensity?.includes(filters.minIntensity) || quake.intensity?.includes(String(filters.minIntensity)));
      const matchesDepth = !filters.minDepth || (quake.depth ?? 0) >= Number(filters.minDepth);
      return matchesSearch && matchesCountry && matchesMagnitude && matchesIntensity && matchesDepth;
    });

    result.sort((a, b) => {
      if (filters.sort === 'magnitude') return b.magnitude - a.magnitude;
      if (filters.sort === 'depth') return (b.depth ?? 0) - (a.depth ?? 0);
      return new Date(b.time).getTime() - new Date(a.time).getTime();
    });

    return result;
  }, [earthquakes, filters]);

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Earthquake list</h1>
            <p className="text-sm text-slate-400">Search, filter, and browse archived seismic events.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setFilters((prev) => ({ ...prev, view: prev.view === 'table' ? 'card' : 'table' }))} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">{filters.view === 'table' ? 'Card view' : 'Table view'}</button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <input value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Search location" className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400" />
          <select value={filters.country} onChange={(event) => setFilters({ ...filters, country: event.target.value })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400">
            <option value="all">All countries</option>
            <option value="Japan">Japan</option>
            <option value="United States">United States</option>
            <option value="Chile">Chile</option>
          </select>
          <input value={filters.minMagnitude} onChange={(event) => setFilters({ ...filters, minMagnitude: event.target.value })} placeholder="Min magnitude" className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400" />
          <input value={filters.minIntensity} onChange={(event) => setFilters({ ...filters, minIntensity: event.target.value })} placeholder="Min intensity" className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400" />
          <input value={filters.minDepth} onChange={(event) => setFilters({ ...filters, minDepth: event.target.value })} placeholder="Min depth" className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400" />
        </div>
        <div className="mt-4 flex justify-end">
          <select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value as EarthquakeFilters['sort'] })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none focus:border-blue-400">
            <option value="latest">Latest</option>
            <option value="magnitude">Magnitude</option>
            <option value="depth">Depth</option>
          </select>
        </div>
      </div>

      <div className="glass rounded-3xl border border-white/10 p-6">
        {filters.view === 'table' ? (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-3 py-3">Location</th>
                  <th className="px-3 py-3">Magnitude</th>
                  <th className="px-3 py-3">Depth</th>
                  <th className="px-3 py-3">Intensity</th>
                  <th className="px-3 py-3">Country</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((quake) => (
                  <tr key={quake.id} className="border-t border-white/10">
                    <td className="px-3 py-3">{new Date(quake.time).toLocaleString('ko-KR')}</td>
                    <td className="px-3 py-3"><Link to={`/earthquakes/${quake.id}`} className="text-blue-300 hover:underline">{quake.location}</Link></td>
                    <td className="px-3 py-3">{quake.magnitude.toFixed(1)}</td>
                    <td className="px-3 py-3">{quake.depth ?? '—'} km</td>
                    <td className="px-3 py-3">{quake.intensity}</td>
                    <td className="px-3 py-3">{quake.country}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((quake) => (
              <Link key={quake.id} to={`/earthquakes/${quake.id}`} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 transition hover:border-blue-400/40">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{quake.location}</p>
                  <span className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-300">M {quake.magnitude.toFixed(1)}</span>
                </div>
                <p className="mt-3 text-sm text-slate-400">{new Date(quake.time).toLocaleString('ko-KR')}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full bg-white/5 px-3 py-1">Depth {quake.depth ?? '—'} km</span>
                  <span className="rounded-full bg-white/5 px-3 py-1">{quake.intensity}</span>
                  <span className="rounded-full bg-white/5 px-3 py-1">{quake.country}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EarthquakeListPage;
