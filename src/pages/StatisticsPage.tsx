import { useEffect, useMemo, useState } from 'react';
import { BarChart, Bar, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts';
import type { Earthquake } from '../types/earthquake';
import { getEarthquakes } from '../services/mockApi';

function StatisticsPage() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);

  useEffect(() => {
    getEarthquakes().then((response) => setEarthquakes(response.earthquakes));
  }, []);

  const monthStats = useMemo(() => {
    const map = new Map<string, number>();
    earthquakes.forEach((quake) => {
      const month = new Date(quake.time).toLocaleString('en-US', { month: 'short' });
      map.set(month, (map.get(month) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [earthquakes]);

  const magnitudeStats = useMemo(() => {
    const buckets = [
      { label: 'M 4-5', count: earthquakes.filter((quake) => quake.magnitude >= 4 && quake.magnitude < 5).length },
      { label: 'M 5-6', count: earthquakes.filter((quake) => quake.magnitude >= 5 && quake.magnitude < 6).length },
      { label: 'M 6+', count: earthquakes.filter((quake) => quake.magnitude >= 6).length }
    ];
    return buckets;
  }, [earthquakes]);

  const countryStats = useMemo(() => {
    const map = new Map<string, number>();
    earthquakes.forEach((quake) => {
      const key = quake.country || 'Global';
      map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [earthquakes]);

  const avgMagnitude = earthquakes.reduce((sum, quake) => sum + quake.magnitude, 0) / (earthquakes.length || 1);
  const avgDepth = earthquakes.reduce((sum, quake) => sum + (quake.depth || 0), 0) / (earthquakes.length || 1);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass rounded-3xl border border-white/10 p-5">
          <p className="text-sm text-slate-400">Average magnitude</p>
          <p className="mt-2 text-3xl font-semibold">{avgMagnitude.toFixed(1)}</p>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-5">
          <p className="text-sm text-slate-400">Average depth</p>
          <p className="mt-2 text-3xl font-semibold">{avgDepth.toFixed(1)} km</p>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-5">
          <p className="text-sm text-slate-400">Total events</p>
          <p className="mt-2 text-3xl font-semibold">{earthquakes.length}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass rounded-3xl border border-white/10 p-6">
          <h2 className="text-xl font-semibold">Monthly occurrence</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#38bdf8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6">
          <h2 className="text-xl font-semibold">Magnitude distribution</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={magnitudeStats} dataKey="count" nameKey="label" outerRadius={90} fill="#38bdf8" label>
                  <Cell fill="#38bdf8" />
                  <Cell fill="#818cf8" />
                  <Cell fill="#f59e0b" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl border border-white/10 p-6">
        <h2 className="text-xl font-semibold">Country breakdown</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={countryStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="count" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default StatisticsPage;
