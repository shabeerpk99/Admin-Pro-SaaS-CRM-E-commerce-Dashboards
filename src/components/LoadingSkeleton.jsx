const LoadingSkeleton = ({ rows = 4 }) => {
  return (
    <div className="space-y-3" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-11 w-full theme-rounded bg-slate-200/80 dark:bg-slate-800/80 animate-pulse"
        />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
