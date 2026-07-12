import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="max-w-xl mx-auto text-center soft-panel theme-rounded p-8 stagger stagger-1">
      <p className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Error</p>
      <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mt-2">404</h1>
      <p className="text-slate-600 dark:text-slate-300 mt-2">The page you are trying to reach is not available.</p>
      <Link
        to="/"
        className="inline-flex items-center justify-center mt-6 px-5 h-11 theme-rounded accent-gradient text-white font-semibold"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;




