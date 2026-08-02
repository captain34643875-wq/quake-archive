import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Search, Waves, ShieldAlert, TrendingUp } from 'lucide-react';
import type { Earthquake } from '../types/earthquake';
import { getEarthquakes } from '../services/mockApi';

function HomePage() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getEarthquakes().then((response) => setEarthquakes(response.earthquakes));
  }, []);

  const filtered = useMemo(() => {
    return earthquakes.filter((quake) =>
      quake.location.toLowerCase().includes(query.toLowerCase()) || quake.country?.toLowerCase().includes(query.toLowerCase())
    );
  }, [earthquakes, query]);

  const latest = filtered[0];
  const weeklyCount = filtered.length;
  const todayCount = filtered.filter((quake) => new Date(quake.time).getDate() === new Date().getDate()).length;
  const biggest = filtered.reduce((prev, current) => (current.magnitude > prev.magnitude ? current : prev), filtered[0] || { magnitude: 0 });

  return (
    <div className="space-y-8">
      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass overflow-hidden rounded-3xl border border-white/10 p-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
              <ShieldAlert size={16} />
              Real-time seismic archive
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">QuakeArchive keeps the pulse of every detected earthquake.</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-400">
              This dashboard mirrors the EarthQuakeAlert extension&rsquo;s data model and provides a modern web experience for searching, listing, and analyzing seismic events.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/earthquakes" className="rounded-full bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-400">Browse earthquakes</Link>
              <Link to="/statistics" className="rounded-full border border-white/15 px-5 py-3 font-medium text-slate-200 transition hover:bg-white/10">Open statistics</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-blue-400/20 bg-slate-950/50 p-6">
            <div className="flex items-center gap-2 text-blue-300"><Activity size={18} /> Live overview</div>
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-slate-400">Latest event</p>
                <p className="mt-2 text-xl font-semibold">{latest?.location || 'No data'}</p>
                <p className="text-sm text-slate-500">Magnitude {latest?.magnitude.toFixed(1) || '0.0'}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Today</p>
                  <p className="text-2xl font-semibold">{todayCount}</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">This week</p>
                  <p className="text-2xl font-semibold">{weeklyCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass rounded-3xl border border-white/10 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent detections</h2>
            <Link to="/earthquakes" className="text-sm text-blue-300">View all</Link>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-500" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by place or country" className="w-full rounded-2xl border border-white/10 bg-slate-900/70 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400" />
          </div>
          <div className="mt-5 space-y-3">
            {filtered.slice(0, 4).map((quake) => (
              <div key={quake.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                <div>
                  <p className="font-medium">{quake.location}</p>
                  <p className="text-sm text-slate-400">{quake.country} • {new Date(quake.time).toLocaleString('ko-KR')}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-300">M {quake.magnitude.toFixed(1)}</p>
                  <p className="text-sm text-slate-400">{quake.intensity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6">
          <h2 className="text-xl font-semibold">Key metrics</h2>
          <div className="mt-6 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <div className="flex items-center gap-2 text-blue-300"><TrendingUp size={16} /> Biggest quake</div>
              <p className="mt-3 text-2xl font-semibold">{biggest?.location || '—'}</p>
              <p className="text-sm text-slate-400">Magnitude {biggest?.magnitude.toFixed(1) || '0.0'}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <div className="flex items-center gap-2 text-cyan-300"><Waves size={16} /> Tsunami watch</div>
              <p className="mt-3 text-lg font-semibold">{filtered.filter((quake) => quake.tsunami?.includes('있')).length} events</p>
              <p className="text-sm text-slate-400">Shared from the original extension data flow</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
