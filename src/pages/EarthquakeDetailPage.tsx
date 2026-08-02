import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Compass, Gauge, Landmark, MapPin, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Earthquake } from '../types/earthquake';
import { getEarthquakeById } from '../services/mockApi';
import 'leaflet/dist/leaflet.css';

function EarthquakeDetailPage() {
  const { id } = useParams();
  const [earthquake, setEarthquake] = useState<Earthquake | null>(null);

  useEffect(() => {
    if (!id) return;
    getEarthquakeById(id).then((quake) => setEarthquake(quake));
  }, [id]);

  if (!earthquake) {
    return <div className="glass rounded-3xl border border-white/10 p-8 text-slate-300">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <Link to="/earthquakes" className="inline-flex items-center gap-2 text-sm text-blue-300">
        <ArrowLeft size={16} /> Back to list
      </Link>
      <div className="glass rounded-3xl border border-white/10 p-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Event details</p>
            <h1 className="mt-2 text-3xl font-semibold">{earthquake.location}</h1>
            <p className="mt-3 text-slate-400">{new Date(earthquake.time).toLocaleString('ko-KR')}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex items-center gap-2 text-blue-300"><Gauge size={16} /> Magnitude</div>
                <p className="mt-3 text-2xl font-semibold">M {earthquake.magnitude.toFixed(1)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex items-center gap-2 text-cyan-300"><Compass size={16} /> Depth</div>
                <p className="mt-3 text-2xl font-semibold">{earthquake.depth ?? '—'} km</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex items-center gap-2 text-violet-300"><Landmark size={16} /> Intensity</div>
                <p className="mt-3 text-xl font-semibold">{earthquake.intensity}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex items-center gap-2 text-amber-300"><Waves size={16} /> Tsunami</div>
                <p className="mt-3 text-xl font-semibold">{earthquake.tsunami}</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
            <div className="mb-3 flex items-center gap-2 text-blue-300"><MapPin size={16} /> Location map</div>
            <div className="h-[320px] overflow-hidden rounded-2xl">
              {typeof earthquake.latitude === 'number' && typeof earthquake.longitude === 'number' ? (
                <div className="h-full w-full rounded-2xl bg-slate-900/60 p-4 text-sm text-slate-400">
                  <p className="font-medium text-slate-200">Map preview</p>
                  <p className="mt-2">Coordinates: {earthquake.latitude.toFixed(3)}, {earthquake.longitude.toFixed(3)}</p>
                  <p className="mt-2">The interactive map layer is ready for a full Leaflet integration once the environment uses the matching React-Leaflet types.</p>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center rounded-2xl bg-slate-900/60 text-sm text-slate-400">Coordinates unavailable</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EarthquakeDetailPage;
