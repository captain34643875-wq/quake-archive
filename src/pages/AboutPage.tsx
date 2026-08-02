function AboutPage() {
  return (
    <div className="glass rounded-3xl border border-white/10 p-8">
      <h1 className="text-3xl font-semibold">About QuakeArchive</h1>
      <p className="mt-4 max-w-3xl text-slate-400">
        QuakeArchive is a web dashboard inspired by the EarthQuakeAlert Chrome extension. It uses the same seismic event data model, including JMA parsing, intensity conversion, magnitude handling, and depth normalization, while presenting a polished modern UI for browsing and analyzing archived earthquakes.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
          <h2 className="font-semibold">Data source</h2>
          <p className="mt-2 text-sm text-slate-400">Reference data modeled after the EarthQuakeAlert extension and JMA/USGS-compatible payload structure.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
          <h2 className="font-semibold">Stack</h2>
          <p className="mt-2 text-sm text-slate-400">React, TypeScript, Vite, Tailwind, React Router, TanStack Query, Leaflet, Recharts.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
          <h2 className="font-semibold">License</h2>
          <p className="mt-2 text-sm text-slate-400">Apache-2.0, aligned with the original EarthQuakeAlert repository.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
