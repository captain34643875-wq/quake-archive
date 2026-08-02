import { Routes, Route, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import EarthquakeListPage from './pages/EarthquakeListPage';
import EarthquakeDetailPage from './pages/EarthquakeDetailPage';
import StatisticsPage from './pages/StatisticsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

const links = [
  { to: '/', label: 'Home' },
  { to: '/earthquakes', label: 'List' },
  { to: '/statistics', label: 'Statistics' },
  { to: '/about', label: 'About' }
];

function App() {
  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <header className="glass sticky top-0 z-20 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xl font-semibold tracking-tight">QuakeArchive</p>
            <p className="text-sm text-slate-400">EarthQuakeAlert Web Dashboard</p>
          </div>
          <nav className="flex gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-blue-500/20 text-blue-300' : 'text-slate-300 hover:bg-white/10'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/earthquakes" element={<EarthquakeListPage />} />
          <Route path="/earthquakes/:id" element={<EarthquakeDetailPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        Built for EarthQuakeAlert with shared parsing logic and mock API structure.
      </footer>
    </div>
  );
}

export default App;
