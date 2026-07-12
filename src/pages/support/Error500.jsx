import { Link } from "react-router-dom";

const Error500 = () => {
  return (
    <div className="min-h-[70vh] grid place-items-center px-4">
      <div className="max-w-lg w-full soft-panel rounded-2xl p-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">500 Error</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-slate-100">Something went wrong</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">The request failed unexpectedly. Try again or return to the dashboard.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="h-10 px-4 theme-rounded accent-gradient text-white grid place-items-center font-semibold text-sm">Go Home</Link>
          <button type="button" className="h-10 px-4 theme-rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold">Retry</button>
        </div>
      </div>
    </div>
  );
};

export default Error500;




