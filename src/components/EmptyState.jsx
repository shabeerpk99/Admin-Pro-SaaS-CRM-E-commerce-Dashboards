const EmptyState = ({
  title = "No data available",
  description = "Try adjusting filters or add a new record.",
  actionLabel,
  onAction,
}) => {
  return (
    <div className="theme-rounded border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 p-8 text-center">
      <div className="mx-auto mb-4 h-11 w-11 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 grid place-items-center">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 6h16v12H4z" />
          <path d="M4 9h16" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">{description}</p>
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 h-10 px-4 theme-rounded accent-gradient text-white text-sm font-semibold"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
};

export default EmptyState;
