import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-950/40 p-10 text-center">
      <p className="text-6xl font-semibold text-blue-400">404</p>
      <h1 className="mt-4 text-2xl font-semibold">The page you are looking for vanished.</h1>
      <p className="mt-3 max-w-xl text-slate-400">The route may have changed or the requested event could not be found. Return to the archive home and try again.</p>
      <Link to="/" className="mt-6 rounded-full bg-blue-500 px-5 py-3 font-medium text-white">Back to home</Link>
    </div>
  );
}

export default NotFoundPage;
